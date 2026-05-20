const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export async function register(email, password, full_name){
  const res = await fetch(`${API_BASE}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, full_name })
  })
  return res.json()
}

export async function login(email, password){
  const res = await fetch(`${API_BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  return res.json()
}

export async function ask(token, query){
  const res = await fetch(`${API_BASE}/ask`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify({ query })
  })
  return res.json()
}

export async function uploadFile(token, file){
  const fd = new FormData()
  fd.append('file', file)
  const res = await fetch(`${API_BASE}/upload`, {
    method: 'POST',
    body: fd,
    headers: { 'Authorization': `Bearer ${token}` }
  })
  return res.json()
}
