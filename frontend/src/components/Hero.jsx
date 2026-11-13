import { Link } from 'react-router-dom'
import { useSettings } from '../context/SettingsContext'

// Big banner at the top of the homepage.
function Hero() {
  const restaurant = useSettings()

  return (
    <section className="bg-brand-card">
      <div className="mx-auto max-w-6xl px-4 py-24 text-center md:py-36">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-gold">
          Authentic Ethiopian Cuisine
        </p>
        <h1 className="mt-4 text-4xl font-bold text-brand-cream md:text-6xl">
          Welcome to <span className="text-brand-gold">{restaurant.name}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-brand-cream/80">
          {restaurant.tagline}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/reserve"
            className="rounded-lg bg-brand-gold px-8 py-3 font-semibold text-brand-dark transition hover:bg-brand-gold-light"
          >
            Reserve a Table
          </Link>
          <Link
            to="/menu"
            className="rounded-lg border border-brand-gold px-8 py-3 font-semibold text-brand-gold transition hover:bg-brand-gold hover:text-brand-dark"
          >
            View Menu
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Hero