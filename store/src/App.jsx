import React, { useEffect, useState } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import Header from './components/Header'
import ProductList from './components/ProductList'
import Cart from './components/Cart'
import Login from './components/Auth/Login'
import Signup from './components/Auth/Signup'
import AdminDashboard from './components/Admin/Dashboard'
import sampleProducts from './data/sampleProducts'
import { loadData, saveData } from './utils/storage'

export default function App() {
  const [products, setProducts] = useState(() => loadData('products') || sampleProducts)
  const [user, setUser] = useState(() => loadData('user') || null)
  const [adminToken, setAdminToken] = useState(() => localStorage.getItem('admin_token'))
  const [searchQuery, setSearchQuery] = useState('')
  const [cart, setCart] = useState(() => loadData('cart') || [])
  const navigate = useNavigate()

  useEffect(() => saveData('products', products), [products])
  useEffect(() => saveData('user', user), [user])
  useEffect(() => saveData('cart', cart), [cart])

  function addToCart(product) {
    setCart(prev => {
      const found = prev.find(p => p.id === product.id)
      if (found) return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + 1 } : p)
      return [...prev, { ...product, qty: 1 }]
    })
  }

  function checkout() {
    // Call backend to create a Stripe Checkout session (or simulate if server has no Stripe key)
    fetch('http://localhost:4000/api/create-checkout-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cart })
    }).then(r=>r.json()).then(data=>{
      if(data.url){ window.location = data.url }
      else if (data.message){
        // simulated success — update purchases locally
        const updated = products.map(p => {
          const inCart = cart.find(c => c.id === p.id)
          if (inCart) return { ...p, purchases: (p.purchases || 0) + inCart.qty }
          return p
        })
        setProducts(updated)
        setCart([])
        navigate('/')
        alert(data.message)
      } else {
        alert('Checkout failed')
      }
    }).catch(err=>{ console.error(err); alert('Checkout error') })
  }

  // keep adminToken in sync when AdminLogin writes to localStorage
  useEffect(()=>{
    function onChange(){ setAdminToken(localStorage.getItem('admin_token')) }
    window.addEventListener('admin_token_changed', onChange)
    return ()=> window.removeEventListener('admin_token_changed', onChange)
  },[])

  // load products from backend if available
  useEffect(()=>{
    fetch('http://localhost:4000/api/products').then(r=>r.json()).then(serverProducts=>{
      if(Array.isArray(serverProducts) && serverProducts.length) setProducts(serverProducts)
    }).catch(()=>{})
  }, [])

  // load products from backend if available
  useEffect(()=>{
    fetch('http://localhost:4000/api/products').then(r=>r.json()).then(serverProducts=>{
      if(Array.isArray(serverProducts) && serverProducts.length) setProducts(serverProducts)
    }).catch(()=>{})
  }, [])

  return (
    <div className="app">
      <Header user={user} setUser={setUser} cart={cart} adminToken={adminToken} setSearchQuery={setSearchQuery} />
      <main>
        <Routes>
          <Route path="/" element={<ProductList products={products} addToCart={addToCart} setProducts={setProducts} query={searchQuery} />} />
          <Route path="/cart" element={<Cart cart={cart} setCart={setCart} checkout={checkout} />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/signup" element={<Signup setUser={setUser} />} />
          <Route path="/admin/*" element={<AdminDashboard products={products} setProducts={setProducts} />} />
          <Route path="/product/:id" element={<ProductDetails products={products} addToCart={addToCart} setProducts={setProducts} />} />
          <Route path="*" element={<div style={{padding:20}}>Page not found — <Link to="/">Go home</Link></div>} />
        </Routes>
      </main>
    </div>
  )
}

// Lazy load ProductDetails to keep file small; component below
import { useParams } from 'react-router-dom'
function ProductDetails({ products, addToCart, setProducts }){
  const { id } = useParams()
  const p = products.find(x=>x.id===id)
  useEffect(()=>{
    if(!p) return
    setProducts(prev=>prev.map(it=> it.id===p.id? {...it, clicks:(it.clicks||0)+1 } : it))
  },[id])
  if(!p) return <div style={{padding:20}}>Product not found</div>
  return (
    <div style={{maxWidth:1000,margin:20,display:'flex',gap:18}}>
      <div style={{flex:'0 0 420px'}}>
        <img src={p.img} alt="" style={{width:'100%',borderRadius:12,objectFit:'cover'}} />
      </div>
      <div style={{flex:1}}>
        <h2>{p.title}</h2>
        <div className="small-muted">{p.category}</div>
        <p style={{fontSize:20,fontWeight:700}}>{p.currency} {p.price}</p>
        <p className="small-muted">Clicked: {p.clicks||0} — Purchased: {p.purchases||0}</p>
        <div style={{marginTop:12}}>
          <button className="btn" onClick={()=>addToCart(p)}>Add to cart</button>
        </div>
      </div>
    </div>
  )
}
