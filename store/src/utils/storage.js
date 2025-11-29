export function loadData(key){
  try{const raw = localStorage.getItem(key); return raw?JSON.parse(raw):null}catch(e){return null}
}

export function saveData(key, value){
  try{localStorage.setItem(key, JSON.stringify(value))}catch(e){console.error('saveData',e)}
}
