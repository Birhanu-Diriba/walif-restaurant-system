import { useState } from 'react'
import { Link } from 'react-router-dom'
import { createReservation } from '../services/api'
import { useSettings } from '../context/SettingsContext'

function isValidEthiopianPhone(value) {
  return /^(\+251|251|0)?[79]\d{8}$/.test(value.replace(/[\s-]/g, ''))
}

const empty = { name: '', phone: '', email: '', date: '', time: '', guests: 2, notes: '' }

function Reserve() {
  const restaurant = useSettings()
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [result, setResult] = useState(null)
  const [sending, setSending] = useState(false)

  const today = new Date().toISOString().slice(0, 10)

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function validate() {
    const found = {}
    if (form.name.trim().length < 2) found.name = 'Please enter your name.'
    if (!isValidEthiopianPhone(form.phone)) found.phone = 'Enter a valid phone, e.g. +251 911 000 000 or 0911 000 000.'
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) found.email = 'Enter a valid email, or leave it empty.'
    if (!form.date) found.date = 'Choose a date.'
    else if (form.date < today) found.date = 'The date cannot be in the past.'
    if (!form.time) found.time = 'Choose a time.'
    const g = Number(form.guests)
    if (!Number.isInteger(g) || g < 1 || g > 30) found.guests = 'Guests must be 1 to 30. For larger groups, please call us.'
    return found
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setMessage('')
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setSending(true)
    try {
      setResult(await createReservation({ ...form, guests: Number(form.guests) }))
      setForm(empty)
    } catch (err) {
      setMessage(err.message)
    } finally {
      setSending(false)
    }
  }

  const inputClass =
    'mt-1 w-full rounded-lg border border-brand-gold/30 bg-brand-card px-4 py-3 text-brand-cream placeholder:text-brand-cream/50 focus:border-brand-gold focus:outline-none'

  if (result) {
    return (
      <section className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-brand-gold">Request received</h1>
        <p className="mt-4 text-brand-cream/80">{result.message}</p>
        <p className="mt-4 rounded-xl border border-brand-gold/30 bg-brand-card p-4">
          Your reference: <strong className="text-brand-gold">{result.reference}</strong>
        </p>
        <p className="mt-4 text-sm text-brand-cream/60">
          Your table is <strong>not</strong> booked until the restaurant confirms. Questions? Call {restaurant.phone}.
        </p>
        <Link to="/" className="mt-8 inline-block text-brand-gold hover:underline">&larr; Back to home</Link>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-xl px-4 py-16">
      <h1 className="text-4xl font-bold text-brand-gold">Reserve a Table</h1>
      <p className="mt-2 text-brand-cream/70">
        Send a request. We will contact you to confirm. It is not a booking until we do.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 rounded-xl border border-brand-gold/20 bg-brand-card p-6">
        {message && <p className="mb-4 rounded-lg border border-brand-red/50 p-3 text-sm" role="alert">{message}</p>}

        <div>
          <label htmlFor="name">Name</label>
          <input id="name" name="name" value={form.name} onChange={change} className={inputClass} />
          {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name}</p>}
        </div>
        <div className="mt-4">
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" value={form.phone} onChange={change} placeholder="+251 911 000 000" className={inputClass} />
          {errors.phone && <p className="mt-1 text-sm text-red-400">{errors.phone}</p>}
        </div>
        <div className="mt-4">
          <label htmlFor="email">Email (optional)</label>
          <input id="email" name="email" type="email" value={form.email} onChange={change} className={inputClass} />
          {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email}</p>}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="date">Date</label>
            <input id="date" name="date" type="date" min={today} value={form.date} onChange={change} className={inputClass} />
            {errors.date && <p className="mt-1 text-sm text-red-400">{errors.date}</p>}
          </div>
          <div>
            <label htmlFor="time">Time</label>
            <input id="time" name="time" type="time" value={form.time} onChange={change} className={inputClass} />
            {errors.time && <p className="mt-1 text-sm text-red-400">{errors.time}</p>}
          </div>
          <div>
            <label htmlFor="guests">Guests</label>
            <input id="guests" name="guests" type="number" min="1" max="30" value={form.guests} onChange={change} className={inputClass} />
            {errors.guests && <p className="mt-1 text-sm text-red-400">{errors.guests}</p>}
          </div>
        </div>
        <div className="mt-4">
          <label htmlFor="notes">Special requests (optional)</label>
          <textarea id="notes" name="notes" rows="3" maxLength={500} value={form.notes} onChange={change} className={inputClass} />
        </div>

        <button type="submit" disabled={sending} className="mt-6 w-full rounded-lg bg-brand-gold px-6 py-3 font-semibold text-brand-dark hover:bg-brand-gold-light disabled:opacity-60">
          {sending ? 'Sending...' : 'Send Request'}
        </button>
      </form>
    </section>
  )
}

export default Reserve