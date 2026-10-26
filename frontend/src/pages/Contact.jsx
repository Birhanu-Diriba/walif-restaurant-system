import { useState } from 'react'
import { restaurant } from '../config/restaurant'
import { formatTime } from '../utils/hours'
import SocialLinks from '../components/SocialLinks'

// Accepts common Ethiopian formats: +251911000000, 0911000000, 0911 000 000, 911000000.
function isValidEthiopianPhone(value) {
  const digits = value.replace(/[\s-]/g, '')
  return /^(\+251|251|0)?[79]\d{8}$/.test(digits)
}

function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  // Update one field as the user types.
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Check every field and return an object of error messages.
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

  function handleSubmit(e) {
    e.preventDefault() // stop the browser from reloading the page
    const found = validate()
    setErrors(found)
    setSubmitted(Object.keys(found).length === 0)
    // Phase 6: send the form to the backend here.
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

            {/* NEW: social media icons */}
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

          <p className="mt-2 rounded-lg border border-brand-gold/30 bg-brand-dark p-3 text-sm text-brand-cream/80">
            Demo form: messages are not delivered yet. Please call us for now.
          </p>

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
            className="mt-6 w-full rounded-lg bg-brand-gold px-6 py-3 font-semibold text-brand-dark transition hover:bg-brand-gold-light"
          >
            Send Message
          </button>

          {submitted && (
            <p className="mt-4 rounded-lg bg-brand-card p-3 text-sm text-brand-cream" role="status">
              Form checked successfully. Sending is not connected yet, so this message was not delivered.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

export default Contact