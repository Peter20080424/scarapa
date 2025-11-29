import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loadData, saveData } from '../../utils/storage'

export default function Login({ setUser }){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  function submit(e){
    e.preventDefault()
    const users = loadData('users') || []
    const found = users.find(u=>u.email===email && u.password===password)
    if(found){ setUser({ name: found.name, email: found.email }); navigate('/') }
    else alert('Invalid credentials (demo stores users in localStorage)')
  }

  return (
    <div style={{maxWidth:420,margin:20}}>
      <h3>Login</h3>
      <form onSubmit={submit}>
        <div><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <div><input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
        <div><button className="button" type="submit">Login</button></div>
      </form>
    </div>
  )
}
