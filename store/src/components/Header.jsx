import React from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'

export default function Header({ user, setUser, cart, adminToken, setSearchQuery }){
  const navigate = useNavigate()
  function logout(){ setUser(null); navigate('/') }
  const token = adminToken || localStorage.getItem('admin_token')
  const location = useLocation()
  const onAdminPage = location.pathname && location.pathname.startsWith('/admin')
  return (
    <header className="header">
      <div style={{display:'flex',alignItems:'center',gap:14}}>
        <Link to="/" className="logo">Scarpa Sport</Link>
        <div className="muted" style={{fontSize:13}}>Your local sports store</div>
      </div>

      <div style={{flex:1,display:'flex',justifyContent:'center'}}>
        <div style={{maxWidth:720,width:'100%'}}>
          <input placeholder="Search for products..." style={{width:'100%',padding:10,borderRadius:10,border:'1px solid #e6e6e6'}} onChange={e=>setSearchQuery?.(e.target.value)} />
        </div>
      </div>

      <div className="nav">
        <Link className="nav-link" to="/">Store</Link>
        <Link className="nav-link" to="/cart">Cart ({cart.reduce((s,c)=>s+c.qty,0)})</Link>
        {user? (
          <span style={{display:'inline-flex',alignItems:'center',gap:8}}>
            <span className="small-muted">Hi, {user.name}</span>
            <button className="nav-link" onClick={logout}>Logout</button>
          </span>
        ) : (
          <>
            <Link className="nav-link" to="/login">Login</Link>
            <Link className="nav-link" to="/signup">Signup</Link>
          </>
        )}
        {token ? <Link className="nav-link" to="/admin">Admin</Link> : null}
        {token && onAdminPage ? <Link className="nav-link" to="/admin/logout">Admin Logout</Link> : null}
      </div>
    </header>
  )
}
