import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useSettings } from '../context/SettingsContext'
import { useAuth } from '../context/AuthContext'
import ThemeSwitcher from './ThemeSwitcher'

const links = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/contact', label: 'Contact' },
]

function Navbar() {
  const restaurant = useSettings()
  const { token } = useAuth()
  const [open, setOpen] = useState(false)

  // Logged in: go to the dashboard. Otherwise: the login page.
  const adminTo = token ? '/admin' : '/admin/login'
  const adminLabel = token ? 'Dashboard' : 'Login'

  const linkClass = ({ isActive }) =>
    `transition hover:text-brand-gold ${
      isActive ? 'text-brand-gold' : 'text-brand-cream'
    }`

  const adminClass =
    'rounded-lg border border-brand-gold/40 px-3 py-1 text-sm text-brand-gold transition hover:bg-brand-gold hover:text-brand-dark'

  return (
    <header className="sticky top-0 z-50 border-b border-brand-gold/20 bg-brand-dark/95 backdrop-blur">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4"
        aria-label="Main navigation"
      >
        <Link to="/" className="text-xl font-bold text-brand-gold">
          {restaurant.name}
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end className={linkClass}>
              {link.label}
            </NavLink>
          ))}

          <Link
            to="/reserve"
            className="rounded-lg bg-brand-gold px-5 py-2 font-semibold text-brand-dark transition hover:bg-brand-gold-light"
          >
            Reserve a Table
          </Link>

          <ThemeSwitcher />

          <Link to={adminTo} className={adminClass}>
            {adminLabel}
          </Link>
        </div>

        {/* Hamburger button (phones) */}
        <button
          type="button"
          className="rounded-md p-2 text-brand-cream md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? '✕' : '☰'}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="flex flex-col gap-4 border-t border-brand-gold/20 px-4 py-4 md:hidden">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}

          <Link
            to="/reserve"
            onClick={() => setOpen(false)}
            className="rounded-lg bg-brand-gold px-5 py-2 text-center font-semibold text-brand-dark"
          >
            Reserve a Table
          </Link>

          <ThemeSwitcher />

          <Link to={adminTo} onClick={() => setOpen(false)} className={`${adminClass} text-center`}>
            {adminLabel}
          </Link>
        </div>
      )}
    </header>
  )
}

export default Navbar