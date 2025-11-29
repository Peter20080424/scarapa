import React, { useMemo, useState } from 'react'
import Sidebar from './Sidebar'
import ProductCard from './ProductCard'

export default function ProductList({ products, addToCart, setProducts, query = '', setQuery }){
  const [category, setCategory] = useState('All')
  const [localQuery, setLocalQuery] = useState(query || '')

  const categories = useMemo(()=>['All', ...Array.from(new Set(products.map(p=>p.category)))],[products])

  const search = (setQuery && typeof setQuery === 'function') ? query : localQuery
  const filtered = products.filter(p=>{
    if(category!=='All' && p.category!==category) return false
    if(search && !p.title.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  function incrementClick(id){
    setProducts(prev=>prev.map(p=>p.id===id?{...p, clicks:(p.clicks||0)+1}:p))
  }

  return (
    <div className="grid">
      <aside className="sidebar">
        <Sidebar categories={categories} category={category} setCategory={setCategory} />
      </aside>
      <section>
        <div className="search">
          <input placeholder="Search products by name..." value={setQuery? query: localQuery} onChange={e=>{
            if(setQuery) setQuery(e.target.value)
            else setLocalQuery(e.target.value)
          }} />
        </div>
        <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:12}}>
          {categories.map(c => (
            <button key={c} onClick={()=>setCategory(c)} className="nav-link" style={{padding:'6px 10px',background:c===category?'#e9f2ff':'transparent'}}>{c}</button>
          ))}
        </div>
        <div className="product-grid">
          {filtered.map(p=> (
            <ProductCard key={p.id} product={p} addToCart={()=>{incrementClick(p.id); addToCart(p)}} />
          ))}
        </div>
      </section>
    </div>
  )
}
