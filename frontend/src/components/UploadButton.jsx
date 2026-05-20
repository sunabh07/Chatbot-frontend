import React, { useRef } from 'react'
import * as api from '../api'

export default function UploadButton({ token, onSuccess }){
  const ref = useRef()

  const onFile = async (e)=>{
    const file = e.target.files[0]
    if(!file) return
    try{
      const res = await api.uploadFile(token, file)
      onSuccess && onSuccess(res)
    }catch(err){
      onSuccess && onSuccess({ status: false, error: String(err) })
    }finally{
      ref.current.value = ''
    }
  }

  return (
    <label className="upload-btn">
      Upload
      <input ref={ref} type="file" onChange={onFile} style={{ display: 'none' }} />
    </label>
  )
}
