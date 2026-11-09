import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  fetchAllPromotions,
  createPromotion,
  updatePromotion,
  deletePromotion,
} from '../../services/api'
import { formatCurrency } from '../../utils/formatCurrency'

const emptyForm = {
  title: '',
  description: '',
  discountType: 'percent',
  discountValue: '',
  validUntil: '',
  active: true,
}

function PromotionsManager() {
  const { token, logout } = useAuth()
  const [items, setItems] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)

  function load() {
    fetchAllPromotions(token)
      .then(setItems)
      .catch((err) => handleError(err))
  }

  useEffect(load, []) // eslint-disable-line react-hooks/exhaustive-deps

  function handleError(err) {
    if (/token|logged in|expired/i.test(err.message)) logout()
    else setMessage(err.message)
  }

  function change(e) {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  function startEdit(item) {
    setEditingId(item._id)
    setMessage('')
    setForm({
      title: item.title,
      description: item.description || '',
      discountType: item.discountType,
      discountValue: String(item.discountValue),
      validUntil: item.validUntil || '',
      active: item.active,
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function reset() {
    setEditingId(null)
    setForm(emptyForm)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setMessage('')
    const value = Number(form.discountValue)
    if (form.title.trim().length < 2) return setMessage('Enter a title.')
    if (!Number.isFinite(value) || value <= 0) return setMessage('Enter a discount above 0.')
    if (form.discountType === 'percent' && value > 100) return setMessage('Percent cannot be more than 100.')

    const payload = { ...form, title: form.title.trim(), discountValue: value }
    setSaving(true)
    try {
      if (editingId) await updatePromotion(token, editingId, payload)
      else await createPromotion(token, payload)
      reset()
      load()
    } catch (err) {
      handleError(err)
    } finally {
      setSaving(false)
    }
  }

  async function toggleActive(item) {
    try {
      const updated = await updatePromotion(token, item._id, { active: !item.active })
      setItems((list) => list.map((i) => (i._id === updated._id ? updated : i)))
    } catch (err) {
      handleError(err)
    }
  }

  async function remove(item) {
    if (!window.confirm(`Delete "${item.title}"?`)) return
    try {
      await deletePromotion(token, item._id)
      setItems((list) => list.filter((i) => i._id !== item._id))
    } catch (err) {
      handleError(err)
    }
  }

  const inputClass =
    'mt-1 w-full rounded-lg border border-brand-gold/30 bg-brand-dark px-4 py-3 text-brand-cream focus:border-brand-gold focus:outline-none'

  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <Link to="/admin" className="text-brand-cream/70 hover:text-brand-gold">&larr; Dashboard</Link>
      <h1 className="mt-4 text-3xl font-bold text-brand-gold">Special Offers</h1>

      <form onSubmit={handleSubmit} className="mt-8 rounded-xl border border-brand-gold/20 bg-brand-card p-6">
        <h2 className="text-xl font-semibold text-brand-gold">{editingId ? 'Edit offer' : 'New offer'}</h2>
        {message && <p className="mt-3 rounded-lg border border-brand-red/50 p-3 text-sm" role="alert">{message}</p>}

        <div className="mt-4">
          <label htmlFor="title">Title</label>
          <input id="title" name="title" value={form.title} onChange={change} className={inputClass} />
        </div>
        <div className="mt-4">
          <label htmlFor="description">Description</label>
          <textarea id="description" name="description" rows="2" maxLength={300} value={form.description} onChange={change} className={inputClass} />
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="discountType">Discount type</label>
            <select id="discountType" name="discountType" value={form.discountType} onChange={change} className={inputClass}>
              <option value="percent">Percent (%)</option>
              <option value="amount">Amount (ETB)</option>
            </select>
          </div>
          <div>
            <label htmlFor="discountValue">Value</label>
            <input id="discountValue" name="discountValue" type="number" min="0" step="0.01" value={form.discountValue} onChange={change} className={inputClass} />
          </div>
          <div>
            <label htmlFor="validUntil">Valid until (optional)</label>
            <input id="validUntil" name="validUntil" type="date" value={form.validUntil} onChange={change} className={inputClass} />
          </div>
        </div>
        <label className="mt-4 flex items-center gap-2">
          <input type="checkbox" name="active" checked={form.active} onChange={change} /> Active (visible on the website)
        </label>

        <div className="mt-6 flex gap-3">
          <button type="submit" disabled={saving} className="rounded-lg bg-brand-gold px-6 py-3 font-semibold text-brand-dark hover:bg-brand-gold-light disabled:opacity-60">
            {saving ? 'Saving...' : editingId ? 'Save changes' : 'Add offer'}
          </button>
          {editingId && (
            <button type="button" onClick={reset} className="rounded-lg border border-brand-gold px-6 py-3 text-brand-gold">
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="mt-8 space-y-3">
        {items.length === 0 && <p className="text-brand-cream/70">No offers yet.</p>}
        {items.map((item) => (
          <div key={item._id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand-gold/20 bg-brand-card p-4">
            <div>
              <p className="font-semibold">{item.title}</p>
              <p className="text-sm text-brand-cream/70">
                {item.discountType === 'percent' ? `${item.discountValue}% off` : `${formatCurrency(item.discountValue)} off`}
                {item.validUntil && ` · until ${item.validUntil}`}
              </p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <label className="flex items-center gap-1">
                <input type="checkbox" checked={item.active} onChange={() => toggleActive(item)} /> Active
              </label>
              <button type="button" onClick={() => startEdit(item)} className="text-brand-gold hover:underline">Edit</button>
              <button type="button" onClick={() => remove(item)} className="text-red-400 hover:underline">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}

export default PromotionsManager