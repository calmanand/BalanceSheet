// src/components/UploadModal.jsx
import React, { useState } from 'react'
import { api } from '../api'

export default function UploadModal({ visible, onClose }) {
  const [file, setFile] = useState(null)
  const [companyId, setCompanyId] = useState('')
  const [status, setStatus] = useState('')
  if (!visible) return null

  function onFileChange(e) { setFile(e.target.files?.[0] ?? null) }

  async function submit(e) {
    e?.preventDefault()
    if (!file) return alert('Choose a PDF')
    if (!companyId) return alert('Provide company id')
    const formData = new FormData()
    formData.append('file', file)
    formData.append('company_id', companyId)
    setStatus('Uploading...')
    try {
      const path = `/company/${encodeURIComponent(companyId)}/upload`
      await api.post(path, formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      setStatus('Upload successful')
      setTimeout(() => { setStatus(''); onClose(); }, 2000)
    } catch (err) {
      console.error(err)
      setStatus('Upload failed: ' + (err.response?.data?.message || err.message))
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h3>Upload PDF</h3>
        <form onSubmit={submit}>
          <input type="file" accept="application/pdf" onChange={onFileChange} />
          <input placeholder="Company ID" value={companyId} onChange={e => setCompanyId(e.target.value)} />
          <div className="form-row">
            <button type="submit">Upload</button>
            <button type="button" className="link" onClick={onClose}>Cancel</button>
          </div>
        </form>
        {status && <div className="muted">{status}</div>}
      </div>
    </div>
  )
}
