import React, { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import AdminLogin from './AdminLogin'
import AdminLogout from './AdminLogout'
import ProductForm from './ProductForm'

export default function AdminDashboard({ products, setProducts }){
  const [q, setQ] = useState('')
  const sortedClicks = [...products].sort((a,b)=> (b.clicks||0)-(a.clicks||0)).slice(0,5)
  const sortedPurchases = [...products].sort((a,b)=> (b.purchases||0)-(a.purchases||0)).slice(0,5)
  const filtered = products.filter(p=> !q || p.title.toLowerCase().includes(q.toLowerCase()))

  async function removeProduct(id){
    if(!confirm('Delete product?')) return
    const token = localStorage.getItem('admin_token')
    try{
      const res = await fetch(`http://localhost:4000/api/products/${id}`, { method: 'DELETE', headers: token?{ 'Authorization': `Bearer ${token}` }:{} })
      if(res.ok){
        setProducts(prev=>prev.filter(p=>p.id!==id))
        alert('Deleted')
      } else {
        const err = await res.json().catch(()=>({error:'delete failed'}))
        alert(err.error || 'Delete failed')
      }
    }catch(e){ console.error(e); alert('Delete error') }
  }

  return (
    <div style={{maxWidth:1000,margin:20}}>
      <h3>Admin Dashboard</h3>
      <nav style={{marginBottom:12,display:'flex',alignItems:'center',gap:12}}>
        <Link to="/admin">Overview</Link> | <Link to="/admin/add">Add Product</Link> | <Link to="/admin/login">Admin Login</Link>
        {localStorage.getItem('admin_token') ? <> | <Link to="/admin/logout">Admin Logout</Link></> : null}
        <div style={{marginLeft:'auto'}}>
          <input placeholder="Search products..." value={q} onChange={e=>setQ(e.target.value)} />
        </div>
      </nav>
      <Routes>
        <Route path="/" element={(
          <div style={{display:'flex',gap:12}}>
            <div style={{flex:1}}>
              <h4>Top Clicked</h4>
              <ul>{sortedClicks.map(p=> <li key={p.id}>{p.title} — {p.clicks||0} clicks</li>)}</ul>
              <h4>Top Purchased</h4>
              <ul>{sortedPurchases.map(p=> <li key={p.id}>{p.title} — {p.purchases||0} purchases</li>)}</ul>
            </div>
            <div style={{flex:1}}>
              <h4>All Products</h4>
              <ul style={{listStyle:'none',padding:0}}>
                {filtered.map(p=> (
                  <li key={p.id} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'6px 0'}}>
                    <div style={{display:'flex',gap:12,alignItems:'center'}}>
                      <img src={p.img} alt="" style={{width:56,height:42,objectFit:'cover',borderRadius:6}} />
                      <div>
                        <div style={{fontWeight:600}}>{p.title}</div>
                        <div className="small-muted">{p.currency} {p.price}</div>
                      </div>
                    </div>
                    <div style={{display:'flex',gap:8}}>
                      <button onClick={()=>navigator.clipboard.writeText(`${window.location.origin}/product/${p.id}`)}>Copy Link</button>
                      <button onClick={()=>removeProduct(p.id)} style={{color:'#ff4d4f'}}>Delete</button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )} />
        <Route path="add" element={<ProductForm products={products} setProducts={setProducts} />} />
        <Route path="login" element={<AdminLogin />} />
        <Route path="logout" element={<AdminLogout />} />
      </Routes>
    </div>
  )
}
