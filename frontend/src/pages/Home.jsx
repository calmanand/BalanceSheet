// src/pages/Home.jsx
import React, { useContext, useState } from 'react'
import { AuthContext } from '../contexts/AuthContext'
import CreateCompanyModal from '../components/CreateCompanyModal'
import UploadModal from '../components/UploadModal'
import { api } from '../api'

export default function Home() {
  const { user, logout } = useContext(AuthContext)
  const [showCreate, setShowCreate] = useState(false)
  const [showUpload, setShowUpload] = useState(false)
  const [queryText, setQueryText] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)

  async function submitQuery(e) {
    e?.preventDefault()
    if (!queryText.trim()) return
    const userMsg = { from: 'me', text: queryText }
    setMessages(m => [...m, userMsg])
    setQueryText('')
    setLoading(true)
    try {
      const res = await api.post('/qa', { query: userMsg.text })
      const reply = res.data?.message ?? res.data?.reply ?? JSON.stringify(res.data)
      setMessages(m => [...m, { from: 'bot', text: reply }])
    } catch (err) {
      console.error(err)
      setMessages(m => [...m, { from: 'bot', text: 'Error: ' + (err.response?.data?.message || err.message) }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="main-root">
      <header className="topbar">
        <div>Welcome, {user?.name ?? user?.email ?? 'User'}</div>
        <div>
          <button onClick={logout} className="small">Logout</button>
        </div>
      </header>

      <main className="content">
        <section className="controls">
          <button onClick={() => setShowCreate(true)}>Create Company</button>
          <button onClick={() => setShowUpload(true)}>Upload</button>
        </section>''
       
        <section className="query-area">
          <form onSubmit={submitQuery} className="query-form">
            <textarea placeholder="Write your query here..." value={queryText} onChange={(e) => setQueryText(e.target.value)} />
            <div className="form-row">
              <button type="submit">Send</button>
              {loading && <span className="muted">Thinking...</span>}
            </div>
          </form>

          <div className="chat-box">
            {messages.length === 0 && <div className="muted">No messages yet — submit a query above.</div>}
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.from === 'me' ? 'me' : 'bot'}`}>
                <div className="bubble">{m.text}</div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <CreateCompanyModal visible={showCreate} onClose={() => setShowCreate(false)} />
      <UploadModal visible={showUpload} onClose={() => setShowUpload(false)} />
    </div>
  )
}
