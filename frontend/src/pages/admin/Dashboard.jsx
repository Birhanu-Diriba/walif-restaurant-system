import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

function Dashboard() {
  const { user, logout } = useAuth()

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-brand-gold">Dashboard</h1>
          <p className="mt-1 text-brand-cream/70">
            Signed in as {user?.name} ({user?.email})
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            to="/"
            className="rounded-lg border border-brand-gold px-5 py-2 text-brand-gold hover:bg-brand-gold hover:text-brand-dark"
          >
            View website
          </Link>
          <button
            type="button"
            onClick={logout}
            className="rounded-lg bg-brand-gold px-5 py-2 font-semibold text-brand-dark hover:bg-brand-gold-light"
          >
            Log out
          </button>
        </div>
      </div>

      <p className="mt-10 rounded-xl border border-brand-gold/20 bg-brand-card p-6 text-brand-cream/80">
        Menu, reservation, and settings tools will appear here in the next steps.
      </p>
    </main>
  )
}

export default Dashboard