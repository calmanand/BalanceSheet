// src/pages/Signup.jsx
import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../api'
import { AuthContext } from '../contexts/AuthContext'

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', companyId: '', role: 'analyst' })
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { login } = useContext(AuthContext)

  function change(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })) }

  async function submit(e) {
    e.preventDefault()
    setError('')
    try {
      const res = await api.post('/auth/signup', {
        name: form.name,
        email: form.email,
        password: form.password,
        company_id: form.companyId,
        role: form.role,
      })
      if (res.data?.token) {
        login(res.data.token, res.data.user ?? { name: form.name, email: form.email })
        navigate('/')
      } else {
        navigate('/login')
      }
    } catch (err) {
      console.error(err)
      setError(err.response?.data?.message || err.message || 'Signup failed')
    }
  }

  return (
    <div className="auth-root">
      <h2>Sign up</h2>
      <form onSubmit={submit} className="auth-form">
        <input name="name" placeholder="Name" value={form.name} onChange={change} required />
        <input name="email" placeholder="Email" value={form.email} onChange={change} type="email" required />
        <input name="password" placeholder="Password" value={form.password} onChange={change} type="password" required />
        <input name="companyId" placeholder="Company ID (optional)" value={form.companyId} onChange={change} />
        <select name="role" value={form.role} onChange={change}>
          <option value="analyst">Analyst</option>
          <option value="top_management">Top Management</option>
        </select>
        <div className="form-row">
          <button type="submit">Sign up</button>
          <Link to="/login" className="link">Login</Link>
        </div>
        {error && <div className="error">{error}</div>}
      </form>
    </div>
  )
}
