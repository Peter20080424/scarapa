import React from 'react'

export default function Cart({ cart, setCart, checkout }){
  function remove(id){ setCart(prev=>prev.filter(p=>p.id!==id)) }
  function changeQty(id, delta){ setCart(prev=>prev.map(p=>p.id===id?{...p, qty: Math.max(1,p.qty+delta)}:p)) }

  const total = cart.reduce((s,c)=>s+c.price*c.qty,0).toFixed(2)

  return (
    <div>
      <h3>Your Cart</h3>
      <div className="cart-list">
        {cart.length===0? <div className="muted">Cart is empty</div> : cart.map(item=> (
          <div key={item.id} className="cart-item">
            <img src={item.img} alt="" style={{width:84,height:64,objectFit:'cover',borderRadius:8}} />
            <div style={{flex:1}}>
              <div style={{fontWeight:600}}>{item.title}</div>
              <div className="small-muted">{item.currency} {item.price}</div>
            </div>
            <div style={{display:'flex',flexDirection:'column',alignItems:'flex-end',gap:8}}>
              <div className="qty-control">
                <button onClick={()=>changeQty(item.id,-1)}>-</button>
                <div style={{padding:'0 8px'}}>{item.qty}</div>
                <button onClick={()=>changeQty(item.id,1)}>+</button>
              </div>
              <div style={{fontWeight:700}}>{item.currency} {(item.price * item.qty).toFixed(2)}</div>
              <div><button onClick={()=>remove(item.id)} style={{background:'transparent',border:'none',color:'#ff4d4f',cursor:'pointer'}}>Remove</button></div>
            </div>
          </div>
        ))}
      </div>
      <div className="checkout-row">
        <div><strong>Total: {cart.length? cart[0]?.currency: 'USD'} {total}</strong></div>
        <div>
          <button className="button" onClick={checkout} disabled={cart.length===0}>Checkout</button>
        </div>
      </div>
    </div>
  )
}
