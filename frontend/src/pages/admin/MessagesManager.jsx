import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { fetchMessages, setMessageRead } from '../../services/api'

function MessagesManager() {
  const { token, logout } = useAuth()
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('loading')
  const [message, setMessage] = useState('')

  function handleError(err) {
    if (/token|logged in|expired/i.test(err.message)) logout()
    else setMessage(err.message)
  }

  useEffect(() => {
    fetchMessages(token)
      .then((data) => {
        setItems(data)
        setStatus('ready')
      })
      .catch((err) => {
        setStatus('error')
        handleError(err)
      })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  async function toggleRead(item) {
    try {
      const updated = await setMessageRead(token, item._id, !item.read)
      setItems((list) => list.map((i) => (i._id === updated._id ? updated : i)))
    } catch (err) {
      handleError(err)
    }
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <Link to="/admin" className="text-brand-cream/70 hover:text-brand-gold">&larr; Dashboard</Link>
      <h1 className="mt-4 text-3xl font-bold text-brand-gold">Messages</h1>

      {message && <p className="mt-4 rounded-lg border border-brand-red/50 p-3 text-sm" role="alert">{message}</p>}
      {status === 'loading' && <p className="mt-8 text-brand-cream/70">Loading...</p>}
      {status === 'error' && <p className="mt-8">Could not load messages.</p>}
      {status === 'ready' && items.length === 0 && (
        <p className="mt-8 rounded-xl border border-brand-gold/20 bg-brand-card p-6 text-brand-cream/70">No messages yet.</p>
      )}

      <div className="mt-6 space-y-3">
        {items.map((m) => (
          <div key={m._id} className={`rounded-xl border bg-brand-card p-4 ${m.read ? 'border-brand-gold/10' : 'border-brand-gold'}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold">{m.name} {!m.read && <span className="ml-2 rounded-full bg-brand-gold px-2 py-0.5 text-xs text-brand-dark">New</span>}</p>
                <p className="text-sm">
                  <a href={`tel:${m.phone.replace(/\s/g, '')}`} className="text-brand-gold hover:underline">{m.phone}</a>
                  {m.email && <> · <a href={`mailto:${m.email}`} className="text-brand-gold hover:underline">{m.email}</a></>}
                </p>
                <p className="text-xs text-brand-cream/60">{new Date(m.createdAt).toLocaleString()}</p>
              </div>
              <button type="button" onClick={() => toggleRead(m)} className="rounded-lg border border-brand-gold px-3 py-1 text-sm text-brand-gold">
                {m.read ? 'Mark unread' : 'Mark read'}
              </button>
            </div>
            <p className="mt-3 whitespace-pre-wrap text-brand-cream/90">{m.message}</p>
          </div>
        ))}
      </div>
    </main>
  )
}

export default MessagesManager