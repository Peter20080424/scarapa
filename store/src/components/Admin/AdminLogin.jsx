import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AdminLogin(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  async function submit(e){
    e.preventDefault()
    try{
      const res = await fetch('http://localhost:4000/api/admin/login', {
        method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ email, password })
      })
      if(res.ok){
        const data = await res.json()
        localStorage.setItem('admin_token', data.token)
        // notify app that admin token changed
        window.dispatchEvent(new Event('admin_token_changed'))
        alert('Admin token saved')
        navigate('/admin')
      } else {
        const err = await res.json()
        alert(err.error || 'Login failed')
      }
    }catch(err){ console.error(err); alert('Login error') }
  }

  return (
    <div style={{maxWidth:420,margin:20}}>
      <h3>Admin Login</h3>
      <form onSubmit={submit}>
        <div><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <div><input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
        <div><button className="button" type="submit">Login as Admin</button></div>
      </form>
    </div>
  )
}
