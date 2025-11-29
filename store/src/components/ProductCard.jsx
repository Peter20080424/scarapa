import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function ProductCard({ product, addToCart }){
  const navigate = useNavigate()
  return (
    <div className="card">
      <img src={product.img} alt={product.title} />
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h4>{product.title}</h4>
        <div className="price">{product.currency} {product.price}</div>
      </div>
      <div className="meta">
        <div className="small-muted">{product.category}</div>
        <div className="small-muted">{(product.clicks||0)} clicks</div>
      </div>
      <div className="card-actions">
        <button className="btn" onClick={addToCart}>Add to cart</button>
        <button className="btn secondary" onClick={()=>navigate(`/product/${product.id}`)}>View</button>
      </div>
    </div>
  )
}
