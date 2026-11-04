import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { restaurant } from '../../config/restaurant'
import { useAuth } from '../../context/AuthContext'

function AdminLogin() {
  const { token, login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Already logged in? Go straight to the dashboard.
  if (token) return <Navigate to="/admin" replace />

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(email, password)
      navigate('/admin', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'mt-1 w-full rounded-lg border border-brand-gold/30 bg-brand-dark px-4 py-3 text-brand-cream focus:border-brand-gold focus:outline-none'

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl border border-brand-gold/30 bg-brand-card p-8"
      >
        <h1 className="text-center text-3xl font-bold text-brand-gold">{restaurant.name}</h1>
        <p className="mt-1 text-center text-brand-cream/70">Owner Login</p>

        <div className="mt-6">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="mt-4">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
          />
          <label className="mt-2 flex items-center gap-2 text-sm text-brand-cream/70">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
            />
            Show password
          </label>
        </div>

        {error && (
          <p className="mt-4 rounded-lg border border-brand-red/50 p-3 text-sm text-brand-cream" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-lg bg-brand-gold px-6 py-3 font-semibold text-brand-dark transition hover:bg-brand-gold-light disabled:opacity-60"
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      <Link to="/" className="mt-6 text-sm text-brand-cream/70 hover:text-brand-gold">
        &larr; Back to website
      </Link>
    </main>
  )
}

export default AdminLogin