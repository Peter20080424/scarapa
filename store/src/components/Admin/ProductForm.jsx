import React, { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { saveData } from '../../utils/storage'

export default function ProductForm({ products, setProducts }){
  const [title, setTitle] = useState('')
  const [price, setPrice] = useState('')
  const [currency, setCurrency] = useState('USD')
  const [category, setCategory] = useState('Misc')
  const [img, setImg] = useState('')
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState('')

  async function submit(e){
    e.preventDefault()
    let imageUrl = img
    try{
      if(file){
        const form = new FormData()
        form.append('file', file)
        const token = localStorage.getItem('admin_token')
        const res = await fetch('http://localhost:4000/api/upload', { method: 'POST', body: form, headers: token?{ 'Authorization': `Bearer ${token}` }:{} })
        const data = await res.json()
        if(data.url) imageUrl = data.url
      }
    }catch(err){ console.error('upload', err) }

    const p = { id: uuidv4(), title, price: parseFloat(price), currency, category, img: imageUrl, clicks:0, purchases:0 }

    // try server persist
    try{
      const token = localStorage.getItem('admin_token')
      const headers = { 'Content-Type':'application/json' }
      if(token) headers['Authorization'] = `Bearer ${token}`
      const res = await fetch('http://localhost:4000/api/products', { method: 'POST', headers, body: JSON.stringify(p) })
      if(res.ok){
        const created = await res.json()
        const next = [created, ...products]
        setProducts(next)
        saveData('products', next)
        setTitle(''); setPrice(''); setImg(''); setFile(null)
        return alert('Product added')
      }
    }catch(err){ console.error('persist', err) }

    // fallback: local only
    const next = [p, ...products]
    setProducts(next)
    saveData('products', next)
    setTitle(''); setPrice(''); setImg(''); setFile(null); setPreview('')
    alert('Product added (local fallback)')
  }

  return (
    <form onSubmit={submit} style={{maxWidth:600}}>
      <div><input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} /></div>
      <div><input placeholder="Price" value={price} onChange={e=>setPrice(e.target.value)} /></div>
      <div><input placeholder="Currency" value={currency} onChange={e=>setCurrency(e.target.value)} /></div>
      <div><input placeholder="Category" value={category} onChange={e=>setCategory(e.target.value)} /></div>
      <div><input placeholder="Image URL" value={img} onChange={e=>setImg(e.target.value)} /></div>
      <div style={{marginTop:8}}>
        <label>Or upload image: <input type="file" accept="image/*" onChange={e=>{
          const f = e.target.files[0]
          setFile(f)
          if(f){
            const url = URL.createObjectURL(f)
            setPreview(url)
          } else setPreview('')
        }} /></label>
      </div>
      {preview && (<div style={{marginTop:8}}><img src={preview} alt="preview" style={{width:180,borderRadius:8}} /></div>)}
      <div><button className="button" type="submit">Add Product</button></div>
      <div className="muted">Note: Image upload is a placeholder — use an external image host or implement server upload.</div>
    </form>
  )
}
