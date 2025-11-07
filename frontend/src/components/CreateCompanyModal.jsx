// src/components/CreateCompanyModal.jsx
import React, { useState } from 'react'
import { api } from '../api'

export default function CreateCompanyModal({ visible, onClose }) {
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  if (!visible) return null

  async function submit() {
    if (!name.trim()) return alert('Enter company name')
    setLoading(true)
    try {
      await api.post('/companies', { name })
      alert('Company created')
      setName('')
      onClose()
    } catch (err) {
      console.error(err)
      alert(err.response?.data?.message || err.message || 'Create failed')
    } finally { setLoading(false) }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h3>Create Company</h3>
        <input placeholder="Company name" value={name} onChange={e => setName(e.target.value)} />
        <div className="form-row">
          <button onClick={submit} disabled={loading}>{loading ? 'Creating...' : 'Create'}</button>
          <button className="link" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  )
}
