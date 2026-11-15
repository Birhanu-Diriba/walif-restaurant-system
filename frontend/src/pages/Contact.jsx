import { useState } from 'react'
import { useSettings } from '../context/SettingsContext'
import { formatTime } from '../utils/hours'
import SocialLinks from '../components/SocialLinks'
import { sendContactMessage } from '../services/api'

// Accepts common Ethiopian formats: +251911000000, 0911000000, 0911 000 000, 911000000.
function isValidEthiopianPhone(value) {
  const digits = value.replace(/[\s-]/g, '')
  return /^(\+251|251|0)?[79]\d{8}$/.test(digits)
}

const emptyForm = { name: '', phone: '', email: '', message: '' }

function Contact() {
  const restaurant = useSettings()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [serverError, setServerError] = useState('')

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function validate() {
    const found = {}
    if (form.name.trim().length < 2) found.name = 'Please enter your name.'
    if (!isValidEthiopianPhone(form.phone)) {
      found.phone = 'Enter a valid phone number, e.g. +251 911 000 000 or 0911 000 000.'
    }
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) {
      found.email = 'Enter a valid email address, or leave it empty.'
    }
    if (form.message.trim().length < 10) {
      found.message = 'Please write at least 10 characters.'
    }
    return found
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setServerError('')
    setSubmitted(false)
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setSending(true)
    try {
      await sendContactMessage(form)
      setSubmitted(true)
      setForm(emptyForm)
    } catch (err) {
      setServerError(err.message)
    } finally {
      setSending(false)
    }
  }

  const inputClass =
    'mt-1 w-full rounded-lg border border-brand-gold/30 bg-brand-card px-4 py-3 text-brand-cream placeholder:text-brand-cream/50 focus:border-brand-gold focus:outline-none'

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-bold text-brand-gold">Contact Us</h1>
      <p className="mt-2 text-brand-cream/70">We would love to hear from you.</p>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        {/* Details */}
        <div className="space-y-6">
          <div className="rounded-xl border border-brand-gold/20 bg-brand-card p-6">
            <h2 className="text-xl font-semibold text-brand-gold">Find Us</h2>
            <p className="mt-3 text-brand-cream/80">{restaurant.address}</p>
            <p className="mt-2">
              <a href={`tel:${restaurant.phone.replace(/\s/g, '')}`} className="hover:text-brand-gold">
                {restaurant.phone}
              </a>
            </p>
            <p className="mt-2">
              <a href={`mailto:${restaurant.email}`} className="hover:text-brand-gold">
                {restaurant.email}
              </a>
            </p>

            <h3 className="mt-6 font-semibold text-brand-cream">Follow us</h3>
            <SocialLinks className="mt-3" />
          </div>

          <div className="rounded-xl border border-brand-gold/20 bg-brand-card p-6">
            <h2 className="text-xl font-semibold text-brand-gold">Opening Hours</h2>
            <ul className="mt-3 space-y-1 text-brand-cream/80">
              {restaurant.hours.map((h) => (
                <li key={h.day} className="flex justify-between">
                  <span>{h.label}</span>
                  <span>{h.closed ? 'Closed' : `${formatTime(h.open)} - ${formatTime(h.close)}`}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="rounded-xl border border-brand-gold/20 bg-brand-card p-6">
          <h2 className="text-xl font-semibold text-brand-gold">Send a Message</h2>

          <div className="mt-4">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" value={form.name} onChange={handleChange} className={inputClass} />
            {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name}</p>}
          </div>

          <div className="mt-4">
            <label htmlFor="phone">Phone</label>
            <input id="phone" name="phone" value={form.phone} onChange={handleChange} placeholder="+251 911 000 000" className={inputClass} />
            {errors.phone && <p className="mt-1 text-sm text-red-400">{errors.phone}</p>}
          </div>

          <div className="mt-4">
            <label htmlFor="email">Email (optional)</label>
            <input id="email" name="email" type="email" value={form.email} onChange={handleChange} className={inputClass} />
            {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email}</p>}
          </div>

          <div className="mt-4">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="4" value={form.message} onChange={handleChange} className={inputClass} />
            {errors.message && <p className="mt-1 text-sm text-red-400">{errors.message}</p>}
          </div>

          <button
            type="submit"
            disabled={sending}
            className="mt-6 w-full rounded-lg bg-brand-gold px-6 py-3 font-semibold text-brand-dark transition hover:bg-brand-gold-light disabled:opacity-60"
          >
            {sending ? 'Sending...' : 'Send Message'}
          </button>

          {serverError && (
            <p className="mt-4 rounded-lg border border-brand-red/50 p-3 text-sm" role="alert">{serverError}</p>
          )}
          {submitted && (
            <p className="mt-4 rounded-lg border border-brand-green/50 p-3 text-sm" role="status">
              Thank you. Your message has been received. We will get back to you.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

export default Contact