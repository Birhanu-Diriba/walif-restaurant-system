import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const cards = [
  { to: '/admin/reservations', title: 'Reservations', text: 'Confirm, reject, or cancel table requests.' },
  { to: '/admin/menu', title: 'Menu', text: 'Add, edit, hide, or feature dishes.' },
  { to: '/admin/offers', title: 'Special Offers', text: 'Create, edit, or switch off promotions.' },
 
 
  { to: '/admin/settings', title: 'Restaurant Settings', text: 'Name, contact details, hours, and social links.' },
{ to: '/admin/messages', title: 'Messages', text: 'Read messages from the contact form.' },
]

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
        {cards.map((c) => (
          <Link
            key={c.to}
            to={c.to}
            className="rounded-xl border border-brand-gold/20 bg-brand-card p-6 transition hover:border-brand-gold"
          >
            <h2 className="text-xl font-semibold text-brand-gold">{c.title}</h2>
            <p className="mt-2 text-brand-cream/70">{c.text}</p>
          </Link>
        ))}
      </div>
    </main>
  )
}

export default Dashboard