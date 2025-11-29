import React from 'react'

export default function Sidebar({ categories, category, setCategory }){
  return (
    <div>
      <h4>Categories</h4>
      <ul style={{listStyle:'none',padding:0}}>
        {categories.map(c=> (
          <li key={c} style={{marginBottom:6}}>
            <button onClick={()=>setCategory(c)} style={{background:c===category? '#ddd':'transparent',border:'none',padding:6,borderRadius:6}}>{c}</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
