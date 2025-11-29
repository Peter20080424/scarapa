import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loadData, saveData } from '../../utils/storage'

export default function Signup({ setUser }){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  function submit(e){
    e.preventDefault()
    const users = loadData('users') || []
    if(users.find(u=>u.email===email)) return alert('User exists')
    const u = { name, email, password }
    users.push(u)
    saveData('users', users)
    setUser({ name, email })
    navigate('/')
  }

  return (
    <div style={{maxWidth:420,margin:20}}>
      <h3>Signup</h3>
      <form onSubmit={submit}>
        <div><input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} /></div>
        <div><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <div><input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
        <div><button className="button" type="submit">Create Account</button></div>
      </form>
    </div>
  )
}
