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

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <Link
          to="/admin/menu"
          className="rounded-xl border border-brand-gold/20 bg-brand-card p-6 transition hover:border-brand-gold"
        >
          <h2 className="text-xl font-semibold text-brand-gold">Menu</h2>
          <p className="mt-2 text-brand-cream/70">Add, edit, hide, or feature dishes.</p>
        </Link>

        <Link
          to="/admin/settings"
          className="rounded-xl border border-brand-gold/20 bg-brand-card p-6 transition hover:border-brand-gold"
        >
          <h2 className="text-xl font-semibold text-brand-gold">Restaurant Settings</h2>
          <p className="mt-2 text-brand-cream/70">Name, contact details, hours, and social links.</p>
        </Link>

<Link
  to="/admin/offers"
  className="rounded-xl border border-brand-gold/20 bg-brand-card p-6 transition hover:border-brand-gold"
>
  <h2 className="text-xl font-semibold text-brand-gold">Special Offers</h2>
  <p className="mt-2 text-brand-cream/70">Create, edit, or switch off promotions.</p>
</Link>
<Link
  to="/admin/reservations"
  className="rounded-xl border border-brand-gold/20 bg-brand-card p-6 transition hover:border-brand-gold"
>
  <h2 className="text-xl font-semibold text-brand-gold">Reservations</h2>
  <p className="mt-2 text-brand-cream/70">Confirm, reject, or cancel table requests.</p>
</Link>

      </div>
    </main>
  )
}

export default Dashboard