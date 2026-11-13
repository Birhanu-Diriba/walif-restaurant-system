import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { fetchReservations, setReservationStatus } from '../../services/api'
import { formatTime } from '../../utils/hours'

const filters = ['all', 'pending', 'confirmed', 'rejected', 'cancelled']

const badge = {
  pending: 'bg-yellow-700/60 text-yellow-100',
  confirmed: 'bg-brand-green text-white',
  rejected: 'bg-brand-red text-white',
  cancelled: 'bg-neutral-600 text-white',
}

function ReservationsManager() {
  const { token, logout } = useAuth()
  const [items, setItems] = useState([])
  const [filter, setFilter] = useState('pending')
  const [status, setStatus] = useState('loading')
  const [message, setMessage] = useState('')

  function handleError(err) {
    if (/token|logged in|expired/i.test(err.message)) logout()
    else setMessage(err.message)
  }

  useEffect(() => {
    setStatus('loading')
    fetchReservations(token, filter === 'all' ? '' : filter)
      .then((data) => {
        setItems(data)
        setStatus('ready')
      })
      .catch((err) => {
        setStatus('error')
        handleError(err)
      })
  }, [filter]) // eslint-disable-line react-hooks/exhaustive-deps

  async function change(item, newStatus) {
    setMessage('')
    try {
      const updated = await setReservationStatus(token, item._id, newStatus)
      // If the new status no longer matches the filter, remove it from view.
      setItems((list) =>
        filter === 'all' || filter === updated.status
          ? list.map((i) => (i._id === updated._id ? updated : i))
          : list.filter((i) => i._id !== updated._id)
      )
    } catch (err) {
      handleError(err)
    }
  }

  const btn = 'rounded-lg px-3 py-1 text-sm font-semibold'

  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <Link to="/admin" className="text-brand-cream/70 hover:text-brand-gold">&larr; Dashboard</Link>
      <h1 className="mt-4 text-3xl font-bold text-brand-gold">Reservations</h1>

      <div className="mt-6 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`rounded-full border px-4 py-2 text-sm font-semibold capitalize ${
              filter === f
                ? 'border-brand-gold bg-brand-gold text-brand-dark'
                : 'border-brand-gold/40 text-brand-gold hover:bg-brand-gold/10'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {message && <p className="mt-4 rounded-lg border border-brand-red/50 p-3 text-sm" role="alert">{message}</p>}
      {status === 'loading' && <p className="mt-8 text-brand-cream/70">Loading...</p>}
      {status === 'error' && <p className="mt-8">Could not load reservations.</p>}
      {status === 'ready' && items.length === 0 && (
        <p className="mt-8 rounded-xl border border-brand-gold/20 bg-brand-card p-6 text-brand-cream/70">
          No {filter === 'all' ? '' : filter} reservations.
        </p>
      )}

      <div className="mt-6 space-y-3">
        {status === 'ready' &&
          items.map((r) => (
            <div key={r._id} className="rounded-xl border border-brand-gold/20 bg-brand-card p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">
                    {r.name} · {r.guests} {r.guests === 1 ? 'guest' : 'guests'}
                  </p>
                  <p className="text-sm text-brand-cream/80">
                    {r.date} at {formatTime(r.time)} · Ref {r.reference}
                  </p>
                  <p className="text-sm">
                    <a href={`tel:${r.phone.replace(/\s/g, '')}`} className="text-brand-gold hover:underline">{r.phone}</a>
                    {r.email && <> · <a href={`mailto:${r.email}`} className="text-brand-gold hover:underline">{r.email}</a></>}
                  </p>
                  {r.notes && <p className="mt-1 text-sm italic text-brand-cream/70">“{r.notes}”</p>}
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${badge[r.status]}`}>{r.status}</span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {r.status === 'pending' && (
                  <>
                    <button type="button" onClick={() => change(r, 'confirmed')} className={`${btn} bg-brand-green text-white`}>Confirm</button>
                    <button type="button" onClick={() => change(r, 'rejected')} className={`${btn} bg-brand-red text-white`}>Reject</button>
                  </>
                )}
                {r.status === 'confirmed' && (
                  <button type="button" onClick={() => change(r, 'cancelled')} className={`${btn} border border-brand-gold text-brand-gold`}>Cancel</button>
                )}
              </div>
            </div>
          ))}
      </div>
    </main>
  )
}

export default ReservationsManager