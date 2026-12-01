import { useState } from 'react'
import { Link } from 'react-router-dom'
import { createReservation } from '../services/api'
import { useSettings } from '../context/SettingsContext'
import { useLanguage } from '../context/LanguageContext'

function isValidEthiopianPhone(value) {
  return /^(\+251|251|0)?[79]\d{8}$/.test(value.replace(/[\s-]/g, ''))
}

const empty = { name: '', phone: '', email: '', date: '', time: '', guests: 2, notes: '' }

function Reserve() {
  const restaurant = useSettings()
  const { t } = useLanguage()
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
    if (form.name.trim().length < 2) found.name = 'err.name'
    if (!isValidEthiopianPhone(form.phone)) found.phone = 'err.phone'
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) found.email = 'err.email'
    if (!form.date) found.date = 'reserve.errDate'
    else if (form.date < today) found.date = 'reserve.errPast'
    if (!form.time) found.time = 'reserve.errTime'
    const g = Number(form.guests)
    if (!Number.isInteger(g) || g < 1 || g > 30) found.guests = 'reserve.errGuests'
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
      setMessage(err.message) // server message, currently English
    } finally {
      setSending(false)
    }
  }

  const inputClass =
    'mt-1 w-full rounded-lg border border-brand-gold/30 bg-brand-card px-4 py-3 text-brand-cream placeholder:text-brand-cream/50 focus:border-brand-gold focus:outline-none'

  const err = (field) => errors[field] && <p className="mt-1 text-sm text-red-400">{t(errors[field])}</p>

  if (result) {
    return (
      <section className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-brand-gold">{t('reserve.receivedTitle')}</h1>
        <p className="mt-4 text-brand-cream/80">{t('reserve.receivedText')}</p>
        <p className="mt-4 rounded-xl border border-brand-gold/30 bg-brand-card p-4">
          {t('reserve.reference')} <strong className="text-brand-gold">{result.reference}</strong>
        </p>
        <p className="mt-4 text-sm text-brand-cream/60">
          {t('reserve.notBooked')} {restaurant.phone}.
        </p>
        <Link to="/" className="mt-8 inline-block text-brand-gold hover:underline">&larr; {t('reserve.back')}</Link>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-xl px-4 py-16">
      <h1 className="text-4xl font-bold text-brand-gold">{t('reserve.title')}</h1>
      <p className="mt-2 text-brand-cream/70">{t('reserve.intro')}</p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 rounded-xl border border-brand-gold/20 bg-brand-card p-6">
        {message && <p className="mb-4 rounded-lg border border-brand-red/50 p-3 text-sm" role="alert">{message}</p>}

        <div>
          <label htmlFor="name">{t('contact.name')}</label>
          <input id="name" name="name" value={form.name} onChange={change} className={inputClass} />
          {err('name')}
        </div>
        <div className="mt-4">
          <label htmlFor="phone">{t('contact.phone')}</label>
          <input id="phone" name="phone" value={form.phone} onChange={change} placeholder="+251 911 000 000" className={inputClass} />
          {err('phone')}
        </div>
        <div className="mt-4">
          <label htmlFor="email">{t('contact.emailOpt')}</label>
          <input id="email" name="email" type="email" value={form.email} onChange={change} className={inputClass} />
          {err('email')}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="date">{t('reserve.date')}</label>
            <input id="date" name="date" type="date" min={today} value={form.date} onChange={change} className={inputClass} />
            {err('date')}
          </div>
          <div>
            <label htmlFor="time">{t('reserve.time')}</label>
            <input id="time" name="time" type="time" value={form.time} onChange={change} className={inputClass} />
            {err('time')}
          </div>
          <div>
            <label htmlFor="guests">{t('reserve.guests')}</label>
            <input id="guests" name="guests" type="number" min="1" max="30" value={form.guests} onChange={change} className={inputClass} />
            {err('guests')}
          </div>
        </div>
        <div className="mt-4">
          <label htmlFor="notes">{t('reserve.notes')}</label>
          <textarea id="notes" name="notes" rows="3" maxLength={500} value={form.notes} onChange={change} className={inputClass} />
        </div>

        <button
          type="submit"
          disabled={sending}
          className="mt-6 w-full rounded-lg bg-brand-gold px-6 py-3 font-semibold text-brand-dark hover:bg-brand-gold-light disabled:opacity-60"
        >
          {sending ? t('reserve.sending') : t('reserve.button')}
        </button>
      </form>
    </section>
  )
}

export default Reserve