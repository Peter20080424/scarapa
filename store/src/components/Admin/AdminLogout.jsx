import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AdminLogout(){
  const navigate = useNavigate()
  useEffect(()=>{
    localStorage.removeItem('admin_token')
    // notify app that admin token changed
    window.dispatchEvent(new Event('admin_token_changed'))
    // small delay to show status then navigate
    const t = setTimeout(()=> navigate('/admin/login'), 600)
    return ()=> clearTimeout(t)
  },[])

  return (
    <div style={{padding:20}}>
      <h3>Signing out...</h3>
      <div className="muted">You are being signed out and will be redirected to the admin login.</div>
    </div>
  )
}
