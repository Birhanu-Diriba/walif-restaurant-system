import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { fetchSettings, updateSettings } from '../../services/api'

const socialKeys = ['facebook', 'instagram', 'tiktok', 'telegram', 'youtube']

function SettingsForm() {
  const { token, logout } = useAuth()
  const [form, setForm] = useState(null)
  const [message, setMessage] = useState('')
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchSettings()
      .then(setForm)
      .catch(() => setMessage('Could not load settings.'))
  }, [])

  function change(e) {
    setSaved(false)
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function changeSocial(e) {
    setSaved(false)
    setForm({ ...form, social: { ...form.social, [e.target.name]: e.target.value } })
  }

  function changeHour(index, field, value) {
    setSaved(false)
    setForm({
      ...form,
      hours: form.hours.map((h, i) => (i === index ? { ...h, [field]: value } : h)),
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setMessage('')
    setSaved(false)
    setSaving(true)
    try {
      const { name, tagline, phone, email, address, social, hours } = form
      const updated = await updateSettings(token, { name, tagline, phone, email, address, social, hours })
      setForm(updated)
      setSaved(true)
    } catch (err) {
      if (/token|logged in|expired/i.test(err.message)) logout()
      else setMessage(err.message)
    } finally {
      setSaving(false)
    }
  }

  const inputClass =
    'mt-1 w-full rounded-lg border border-brand-gold/30 bg-brand-dark px-4 py-3 text-brand-cream focus:border-brand-gold focus:outline-none'

  if (!form) return <p className="p-8">{message || 'Loading...'}</p>

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <Link to="/admin" className="text-brand-cream/70 hover:text-brand-gold">&larr; Dashboard</Link>
      <h1 className="mt-4 text-3xl font-bold text-brand-gold">Restaurant Settings</h1>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6 rounded-xl border border-brand-gold/20 bg-brand-card p-6">
        {message && <p className="rounded-lg border border-brand-red/50 p-3 text-sm" role="alert">{message}</p>}
        {saved && <p className="rounded-lg border border-brand-green/50 p-3 text-sm" role="status">Settings saved.</p>}

        <div>
          <label htmlFor="name">Restaurant name</label>
          <input id="name" name="name" value={form.name} onChange={change} className={inputClass} />
        </div>
        <div>
          <label htmlFor="tagline">Tagline</label>
          <input id="tagline" name="tagline" value={form.tagline} onChange={change} className={inputClass} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="phone">Phone</label>
            <input id="phone" name="phone" value={form.phone} onChange={change} placeholder="+251 911 000 000" className={inputClass} />
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" value={form.email} onChange={change} className={inputClass} />
          </div>
        </div>
        <div>
          <label htmlFor="address">Address</label>
          <input id="address" name="address" value={form.address} onChange={change} className={inputClass} />
        </div>

        <fieldset>
          <legend className="font-semibold text-brand-gold">Social links (leave empty to hide)</legend>
          {socialKeys.map((k) => (
            <div key={k} className="mt-3">
              <label htmlFor={k} className="capitalize">{k}</label>
              <input id={k} name={k} value={form.social?.[k] || ''} onChange={changeSocial} placeholder="https://..." className={inputClass} />
            </div>
          ))}
        </fieldset>

        <fieldset>
          <legend className="font-semibold text-brand-gold">Opening hours</legend>
          <div className="mt-3 space-y-3">
            {form.hours.map((h, i) => (
              <div key={h.day} className="grid grid-cols-[6rem_1fr_1fr_auto] items-center gap-3">
                <span>{h.label}</span>
                <input type="time" aria-label={`${h.label} opens`} value={h.open} disabled={h.closed} onChange={(e) => changeHour(i, 'open', e.target.value)} className={inputClass} />
                <input type="time" aria-label={`${h.label} closes`} value={h.close} disabled={h.closed} onChange={(e) => changeHour(i, 'close', e.target.value)} className={inputClass} />
                <label className="flex items-center gap-1 text-sm">
                  <input type="checkbox" checked={h.closed} onChange={(e) => changeHour(i, 'closed', e.target.checked)} /> Closed
                </label>
              </div>
            ))}
          </div>
        </fieldset>

        <button type="submit" disabled={saving} className="w-full rounded-lg bg-brand-gold px-6 py-3 font-semibold text-brand-dark hover:bg-brand-gold-light disabled:opacity-60">
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </form>
    </main>
  )
}

export default SettingsForm