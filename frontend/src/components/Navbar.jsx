import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { restaurant } from '../config/restaurant'
import ThemeSwitcher from './ThemeSwitcher'

const links = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/contact', label: 'Contact' },
]

function Navbar() {
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `transition hover:text-brand-gold ${
      isActive ? 'text-brand-gold' : 'text-brand-cream'
    }`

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
            to="/contact"
            className="rounded-lg bg-brand-gold px-5 py-2 font-semibold text-brand-dark transition hover:bg-brand-gold-light"
          >
            Reserve a Table
          </Link>

          {/* ThemeSwitcher now FOLLOWS the Reserve button (desktop) */}
          <ThemeSwitcher />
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
            to="/contact"
            onClick={() => setOpen(false)}
            className="rounded-lg bg-brand-gold px-5 py-2 text-center font-semibold text-brand-dark"
          >
            Reserve a Table
          </Link>

          {/* ThemeSwitcher now FOLLOWS the Reserve button (mobile) */}
          <ThemeSwitcher />
        </div>
      )}
    </header>
  )
}

export default Navbar