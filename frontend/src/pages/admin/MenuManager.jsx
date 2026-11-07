import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { fetchMenuItems, updateMenuItem, deleteMenuItem } from '../../services/api'
import { formatCurrency } from '../../utils/formatCurrency'

function MenuManager() {
  const { token, logout } = useAuth()
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('loading') // 'loading' | 'error' | 'ready'
  const [message, setMessage] = useState('')

  function load() {
    fetchMenuItems()
      .then((data) => {
        setItems(data)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }

  useEffect(load, [])

  // If the token is expired or invalid, send the owner back to login.
  function handleError(err) {
    if (/token|logged in|expired/i.test(err.message)) logout()
    else setMessage(err.message)
  }

  async function toggle(item, field) {
    setMessage('')
    try {
      const updated = await updateMenuItem(token, item._id, { [field]: !item[field] })
      setItems((list) => list.map((i) => (i._id === updated._id ? updated : i)))
    } catch (err) {
      handleError(err)
    }
  }

  async function remove(item) {
    if (!window.confirm(`Delete "${item.name}"? This cannot be undone.`)) return
    setMessage('')
    try {
      await deleteMenuItem(token, item._id)
      setItems((list) => list.filter((i) => i._id !== item._id))
    } catch (err) {
      handleError(err)
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-brand-gold">Menu Manager</h1>
        <div className="flex items-center gap-4">
          <Link to="/admin" className="text-brand-cream/70 hover:text-brand-gold">
            &larr; Dashboard
          </Link>
          {/* NEW: add a dish */}
          <Link
            to="/admin/menu/new"
            className="rounded-lg bg-brand-gold px-5 py-2 font-semibold text-brand-dark hover:bg-brand-gold-light"
          >
            + Add Dish
          </Link>
        </div>
      </div>

      {message && (
        <p className="mt-4 rounded-lg border border-brand-red/50 p-3 text-sm" role="alert">
          {message}
        </p>
      )}
      {status === 'loading' && <p className="mt-8 text-brand-cream/70">Loading...</p>}
      {status === 'error' && <p className="mt-8">Could not load the menu.</p>}

      {status === 'ready' && (
        <div className="mt-8 overflow-x-auto rounded-xl border border-brand-gold/20 bg-brand-card">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-brand-gold/20 text-brand-gold">
              <tr>
                <th className="p-3">Dish</th>
                <th className="p-3">Category</th>
                <th className="p-3">Price</th>
                <th className="p-3">Available</th>
                <th className="p-3">Featured</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item._id} className="border-b border-brand-gold/10">
                  <td className="p-3 font-semibold">{item.name}</td>
                  <td className="p-3">{item.category}</td>
                  <td className="p-3">{formatCurrency(item.price)}</td>
                  <td className="p-3">
                    <input
                      type="checkbox"
                      checked={item.available}
                      onChange={() => toggle(item, 'available')}
                      aria-label={`${item.name} available`}
                    />
                  </td>
                  <td className="p-3">
                    <input
                      type="checkbox"
                      checked={item.featured}
                      onChange={() => toggle(item, 'featured')}
                      aria-label={`${item.name} featured`}
                    />
                  </td>
                  <td className="p-3">
                    {/* NEW: edit a dish */}
                    <Link
                      to={`/admin/menu/${item._id}/edit`}
                      className="mr-4 text-brand-gold hover:underline"
                    >
                      Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => remove(item)}
                      className="text-red-400 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
}

export default MenuManager