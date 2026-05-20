import React, { useState, useEffect } from 'react'
import LoginModal from './components/LoginModal'
import Chat from './components/Chat'
import './index.css'

export default function App(){
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [email, setEmail] = useState(localStorage.getItem('email'))

  useEffect(()=>{
    if(token){
      localStorage.setItem('token', token)
    } else {
      localStorage.removeItem('token')
      localStorage.removeItem('email')
      setEmail(null)
    }
  },[token])

  const handleLogin = ({ token, email }) => {
    setToken(token)
    setEmail(email)
    localStorage.setItem('email', email)
  }

  const handleLogout = ()=>{
    setToken(null)
    setEmail(null)
  }

  return (
    <div className="app-root app-background">
      {!token ? (
        <LoginModal onLogin={handleLogin} />
      ) : (
        <Chat token={token} email={email} onLogout={handleLogout} />
      )}
    </div>
  )
}
