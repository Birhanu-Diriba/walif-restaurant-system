import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { fetchMenuItems, createMenuItem, updateMenuItem, uploadImage } from '../../services/api'

const emptyForm = {
  name: '',
  category: '',
  description: '',
  price: '',
  image: '',
  available: true,
  featured: false,
}

function MenuForm() {
  const { id } = useParams() // present when editing
  const isEdit = Boolean(id)
  const { token, logout } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false) // NEW

  // When editing, load the dish. (The API lists all dishes; we pick ours.)
  useEffect(() => {
    if (!isEdit) return
    fetchMenuItems()
      .then((items) => {
        const found = items.find((i) => i._id === id)
        if (!found) return setMessage('Dish not found.')
        setForm({
          name: found.name,
          category: found.category,
          description: found.description || '',
          price: String(found.price),
          image: found.image || '',
          available: found.available,
          featured: found.featured,
        })
      })
      .catch(() => setMessage('Could not load the dish.'))
      .finally(() => setLoading(false))
  }, [id, isEdit])

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  // NEW: runs when the owner picks a photo file.
  async function handleFile(e) {
    const file = e.target.files[0]
    if (!file) return
    setMessage('')

    // Quick checks for fast feedback. The server checks again.
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setMessage('Please choose a JPG, PNG or WebP image.')
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      setMessage('Image is too large (maximum 2 MB).')
      return
    }

    setUploading(true)
    try {
      const url = await uploadImage(token, file)
      setForm((f) => ({ ...f, image: url }))
    } catch (err) {
      if (/token|logged in|expired/i.test(err.message)) logout()
      else setMessage(err.message)
    } finally {
      setUploading(false)
      e.target.value = '' // lets the owner pick the same file again
    }
  }

  // Frontend checks for fast feedback. The server checks again.
  function validate() {
    const found = {}
    if (form.name.trim().length < 2) found.name = 'Enter the dish name.'
    if (!form.category.trim()) found.category = 'Enter a category, e.g. Meat.'
    const price = Number(form.price)
    if (form.price === '' || !Number.isFinite(price) || price < 0) {
      found.price = 'Enter a price in ETB, 0 or more.'
    }
    return found
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setMessage('')
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) return

    const payload = {
      ...form,
      name: form.name.trim(),
      category: form.category.trim(),
      price: Math.round(Number(form.price) * 100) / 100, // 2 decimals max
    }

    setSaving(true)
    try {
      if (isEdit) await updateMenuItem(token, id, payload)
      else await createMenuItem(token, payload)
      navigate('/admin/menu')
    } catch (err) {
      if (/token|logged in|expired/i.test(err.message)) logout()
      else setMessage(err.message)
    } finally {
      setSaving(false)
    }
  }

  const inputClass =
    'mt-1 w-full rounded-lg border border-brand-gold/30 bg-brand-dark px-4 py-3 text-brand-cream focus:border-brand-gold focus:outline-none'

  if (loading) return <p className="p-8">Loading...</p>

  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <Link to="/admin/menu" className="text-brand-cream/70 hover:text-brand-gold">
        &larr; Menu Manager
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-brand-gold">
        {isEdit ? 'Edit Dish' : 'Add Dish'}
      </h1>

      <form onSubmit={handleSubmit} noValidate className="mt-8 rounded-xl border border-brand-gold/20 bg-brand-card p-6">
        {message && (
          <p className="mb-4 rounded-lg border border-brand-red/50 p-3 text-sm" role="alert">{message}</p>
        )}

        <div>
          <label htmlFor="name">Dish name</label>
          <input id="name" name="name" value={form.name} onChange={handleChange} className={inputClass} />
          {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name}</p>}
        </div>

        <div className="mt-4">
          <label htmlFor="category">Category</label>
          <input id="category" name="category" list="categories" value={form.category} onChange={handleChange} className={inputClass} />
          <datalist id="categories">
            <option value="Meat" />
            <option value="Vegetarian" />
            <option value="Breakfast" />
            <option value="Drinks" />
          </datalist>
          {errors.category && <p className="mt-1 text-sm text-red-400">{errors.category}</p>}
        </div>

        <div className="mt-4">
          <label htmlFor="price">Price (ETB)</label>
          <input id="price" name="price" type="number" min="0" step="0.01" value={form.price} onChange={handleChange} className={inputClass} />
          {errors.price && <p className="mt-1 text-sm text-red-400">{errors.price}</p>}
        </div>

        <div className="mt-4">
          <label htmlFor="description">Description</label>
          <textarea id="description" name="description" rows="3" maxLength={500} value={form.description} onChange={handleChange} className={inputClass} />
        </div>

        {/* NEW: photo upload with preview */}
        <div className="mt-4">
          <label htmlFor="photo">Photo</label>
          {form.image && (
            <img
              src={form.image}
              alt="Dish preview"
              className="mt-2 h-40 w-full rounded-lg object-cover"
            />
          )}
          <input
            id="photo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFile}
            disabled={uploading}
            className="mt-2 block w-full text-sm"
          />
          {uploading && <p className="mt-1 text-sm text-brand-cream/70" role="status">Uploading...</p>}
          <p className="mt-1 text-xs text-brand-cream/60">JPG, PNG or WebP, up to 2 MB.</p>
          {form.image && (
            <button
              type="button"
              onClick={() => setForm({ ...form, image: '' })}
              className="mt-2 text-sm text-red-400 hover:underline"
            >
              Remove photo
            </button>
          )}
        </div>

        <div className="mt-4 flex gap-6">
          <label className="flex items-center gap-2">
            <input type="checkbox" name="available" checked={form.available} onChange={handleChange} /> Available
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange} /> Featured
          </label>
        </div>

        <button
          type="submit"
          disabled={saving || uploading}
          className="mt-6 w-full rounded-lg bg-brand-gold px-6 py-3 font-semibold text-brand-dark hover:bg-brand-gold-light disabled:opacity-60"
        >
          {saving ? 'Saving...' : isEdit ? 'Save Changes' : 'Add Dish'}
        </button>
      </form>
    </main>
  )
}

export default MenuForm