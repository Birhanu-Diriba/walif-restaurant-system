import { useState } from 'react'
import { useSettings } from '../context/SettingsContext'
import { useLanguage } from '../context/LanguageContext'
import { formatTime } from '../utils/hours'
import SocialLinks from '../components/SocialLinks'
import { sendContactMessage } from '../services/api'

function isValidEthiopianPhone(value) {
  return /^(\+251|251|0)?[79]\d{8}$/.test(value.replace(/[\s-]/g, ''))
}

const emptyForm = { name: '', phone: '', email: '', message: '' }

function Contact() {
  const restaurant = useSettings()
  const { t } = useLanguage()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({}) // stores error KEYS, translated when shown
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [serverError, setServerError] = useState('')

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function validate() {
    const found = {}
    if (form.name.trim().length < 2) found.name = 'err.name'
    if (!isValidEthiopianPhone(form.phone)) found.phone = 'err.phone'
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) found.email = 'err.email'
    if (form.message.trim().length < 10) found.message = 'err.message'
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

  const err = (field) => errors[field] && <p className="mt-1 text-sm text-red-400">{t(errors[field])}</p>

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-bold text-brand-gold">{t('contact.title')}</h1>
      <p className="mt-2 text-brand-cream/70">{t('contact.subtitle')}</p>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-xl border border-brand-gold/20 bg-brand-card p-6">
            <h2 className="text-xl font-semibold text-brand-gold">{t('contact.findUs')}</h2>
            <p className="mt-3 text-brand-cream/80">{restaurant.address}</p>
            <p className="mt-2">
              <a href={`tel:${restaurant.phone.replace(/\s/g, '')}`} className="hover:text-brand-gold">{restaurant.phone}</a>
            </p>
            <p className="mt-2">
              <a href={`mailto:${restaurant.email}`} className="hover:text-brand-gold">{restaurant.email}</a>
            </p>
            <h3 className="mt-6 font-semibold text-brand-cream">{t('contact.follow')}</h3>
            <SocialLinks className="mt-3" />
          </div>

          <div className="rounded-xl border border-brand-gold/20 bg-brand-card p-6">
            <h2 className="text-xl font-semibold text-brand-gold">{t('contact.hours')}</h2>
            <ul className="mt-3 space-y-1 text-brand-cream/80">
              {restaurant.hours.map((h) => (
                <li key={h.day} className="flex justify-between">
                  <span>{t(`day.${h.day}`)}</span>
                  <span>{h.closed ? t('common.closed') : `${formatTime(h.open)} - ${formatTime(h.close)}`}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="rounded-xl border border-brand-gold/20 bg-brand-card p-6">
          <h2 className="text-xl font-semibold text-brand-gold">{t('contact.send')}</h2>

          <div className="mt-4">
            <label htmlFor="name">{t('contact.name')}</label>
            <input id="name" name="name" value={form.name} onChange={handleChange} className={inputClass} />
            {err('name')}
          </div>
          <div className="mt-4">
            <label htmlFor="phone">{t('contact.phone')}</label>
            <input id="phone" name="phone" value={form.phone} onChange={handleChange} placeholder="+251 911 000 000" className={inputClass} />
            {err('phone')}
          </div>
          <div className="mt-4">
            <label htmlFor="email">{t('contact.emailOpt')}</label>
            <input id="email" name="email" type="email" value={form.email} onChange={handleChange} className={inputClass} />
            {err('email')}
          </div>
          <div className="mt-4">
            <label htmlFor="message">{t('contact.message')}</label>
            <textarea id="message" name="message" rows="4" value={form.message} onChange={handleChange} className={inputClass} />
            {err('message')}
          </div>

          <button
            type="submit"
            disabled={sending}
            className="mt-6 w-full rounded-lg bg-brand-gold px-6 py-3 font-semibold text-brand-dark transition hover:bg-brand-gold-light disabled:opacity-60"
          >
            {sending ? t('contact.sending') : t('contact.button')}
          </button>

          {serverError && (
            <p className="mt-4 rounded-lg border border-brand-red/50 p-3 text-sm" role="alert">{serverError}</p>
          )}
          {submitted && (
            <p className="mt-4 rounded-lg border border-brand-green/50 p-3 text-sm" role="status">{t('contact.success')}</p>
          )}
        </form>
      </div>
    </section>
  )
}

export default Contact