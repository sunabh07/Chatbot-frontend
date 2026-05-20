import React, { useState } from 'react'
import * as api from '../api'

export default function LoginModal({ onLogin }){
  const [isSignup, setIsSignup] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const submit = async (e)=>{
    e.preventDefault()
    setError(null)
    setLoading(true)
    try{
      if(isSignup){
        const data = await api.register(email,password,fullName)
        if(data && data.id){
          // try login after signup
          const res = await api.login(email,password)
          if(res.token){
            onLogin({ token: res.token, email })
          } else {
            setError(res.detail || JSON.stringify(res))
          }
        } else {
          setError(JSON.stringify(data))
        }
      } else {
        const res = await api.login(email,password)
        if(res.token){
          onLogin({ token: res.token, email })
        } else {
          setError(res.detail || JSON.stringify(res))
        }
      }
    }catch(err){
      setError(String(err))
    }finally{setLoading(false)}
  }

  return (
    <div className="modal-backdrop">
      <div className="modal" role="dialog" aria-modal="true">
        <h2 style={{marginBottom:8}}>{isSignup ? 'Create your account' : 'Welcome back'}</h2>
        <div style={{color:'var(--muted)',fontSize:13,marginBottom:12}}>{isSignup ? 'Join us — it only takes a moment.' : 'Login to continue to your chats.'}</div>
        <form onSubmit={submit}>
          <label>Email</label>
          <input autoFocus type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required />
          <label>Password</label>
          <input type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required />
          {isSignup && (
            <>
              <label>Full name</label>
              <input autoComplete="name" value={fullName} onChange={e=>setFullName(e.target.value)} required />
            </>
          )}

          {error && <div className="error">{error}</div>}

          <div className="modal-actions">
            <button type="submit" disabled={loading}>{loading ? 'Please wait...' : (isSignup ? 'Sign Up' : 'Login')}</button>
            <button type="button" onClick={()=>setIsSignup(!isSignup)} className="link-btn">{isSignup ? 'Have an account? Login' : "Don't have an account? Sign Up"}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
