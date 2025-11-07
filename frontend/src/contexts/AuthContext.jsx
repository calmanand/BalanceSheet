// src/contexts/AuthContext.jsx
import React, { createContext, useState, useEffect } from 'react'
import { setAuthToken } from '../api'

export const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [authed, setAuthed] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const storedUser = JSON.parse(localStorage.getItem('user') || 'null')
    if (token) {
      setAuthToken(token)
      setAuthed(true)
      if (storedUser) setUser(storedUser)
    }
  }, [])

  function login(token, u) {
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(u))
    setAuthToken(token)
    setUser(u)
    setAuthed(true)
  }

  function logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setAuthToken(null)
    setUser(null)
    setAuthed(false)
  }

  return (
    <AuthContext.Provider value={{ user, authed, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
