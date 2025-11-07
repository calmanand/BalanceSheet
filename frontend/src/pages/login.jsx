// src/pages/Login.jsx
import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../api'
import { AuthContext } from '../contexts/AuthContext'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { login } = useContext(AuthContext)

  function change(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })) }

  async function submit(e) {
    e.preventDefault()
    setError('')
    try {
      const res = await api.post('/auth/login', { email: form.email, password: form.password })
      const token = res.data?.token
      if (!token) throw new Error('No token in response')
      const user = res.data.user ?? { email: form.email }
      login(token, user)
      navigate('/')
    } catch (err) {
      console.error(err)
      setError(err.response?.data?.message || err.message || 'Login failed')
    }
  }

  return (
    <div className="auth-root">
      <h2>Login</h2>
      <form onSubmit={submit} className="auth-form">
        <input name="email" placeholder="Email" value={form.email} onChange={change} type="email" required />
        <input name="password" placeholder="Password" value={form.password} onChange={change} type="password" required />
        <div className="form-row">
          <button type="submit">Login</button>
          <Link to="/signup" className="link">Sign up</Link>
        </div>
        {error && <div className="error">{error}</div>}
      </form>
    </div>
  )
}
