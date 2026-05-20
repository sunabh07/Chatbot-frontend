import React, { useState, useRef, useEffect } from 'react'
import * as api from '../api'
import Message from './Message'
import UploadButton from './UploadButton'

export default function Chat({ token, email, onLogout }){
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const listRef = useRef(null)
  const [loadingHistory, setLoadingHistory] = useState(false)

  useEffect(()=>{
    if(listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight
  },[messages])

  useEffect(()=>{
    // fetch history on mount
    let mounted = true
    async function load(){
      setLoadingHistory(true)
      try{
        const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/history`,{
          headers: { Authorization: `Bearer ${token}` }
        })
        const data = await res.json()
        if(mounted && data && data.messages){
          setMessages(data.messages.map(m=>({ sender: m.sender, text: m.text })))
        }
      }catch(err){
        console.error('History load failed',err)
      }finally{setLoadingHistory(false)}
    }
    load()
    return ()=>{ mounted=false }
  },[token])

  const send = async ()=>{
    if(!input.trim()) return
    const userText = input.trim()
    setMessages(prev => [...prev, { sender: 'user', text: userText }])
    setInput('')
    try{
      const res = await api.ask(token, userText)
      if(res.answer){
        setMessages(prev => [...prev, { sender: 'ai', text: res.answer }])
      } else if(res.detail){
        setMessages(prev => [...prev, { sender: 'ai', text: `Error: ${res.detail}` }])
      } else {
        setMessages(prev => [...prev, { sender: 'ai', text: JSON.stringify(res) }])
      }
    }catch(err){
      setMessages(prev => [...prev, { sender: 'ai', text: String(err) }])
    }
  }

  const handleUploadSuccess = (res)=>{
    if(res && res.status){
      setMessages(prev => [...prev, { sender: 'ai', text: 'File uploaded successfully.' }])
    } else {
      setMessages(prev => [...prev, { sender: 'ai', text: 'File upload failed.' }])
    }
  }

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="header-left">
          <div className="app-title">Chatbot</div>
        </div>
        <div className="header-right">
          <span className="user-email">{email}</span>
          <button onClick={onLogout} className="logout-btn">Logout</button>
        </div>
      </div>

      <div className="messages" ref={listRef}>
        {loadingHistory && <div className="loading">Loading history...</div>}
        {messages.map((m, i) => <Message key={i} sender={m.sender} text={m.text} />)}
      </div>

      <div className="chat-actions">
        <UploadButton token={token} onSuccess={handleUploadSuccess} />
        <input placeholder="Type a message" value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{ if(e.key==='Enter') send() }} />
        <button onClick={send}>Send</button>
      </div>
    </div>
  )
}
