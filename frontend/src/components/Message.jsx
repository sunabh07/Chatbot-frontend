import React from 'react'

function renderText(text){
  if(text === null || text === undefined) return ''
  if(typeof text === 'string' || typeof text === 'number' || typeof text === 'boolean') return String(text)
  if(Array.isArray(text)){
    return text.map((item,i)=> (
      <div key={i}>{typeof item === 'object' ? JSON.stringify(item) : String(item)}</div>
    ))
  }
  // object with common fields (render a card)
  if(typeof text === 'object'){
    const t = text
    if(t.title || t.url || t.content){
      return (
        <div className="result-card">
          {t.title && <div className="result-title"><a href={t.url || '#'} target="_blank" rel="noreferrer">{t.title}</a></div>}
          {t.content && <div className="result-snippet">{t.content}</div>}
          {t.url && <div className="result-url">{t.url}</div>}
        </div>
      )
    }
    try{ return JSON.stringify(text) }catch(e){ return String(text) }
  }
  return ''
}

export default function Message({ sender, text }){
  const cls = sender === 'user' ? 'msg user' : 'msg ai'
  return (
    <div className={cls}>
      <div className="bubble">{renderText(text)}</div>
    </div>
  )
}
