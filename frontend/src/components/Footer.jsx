import { restaurant } from '../config/restaurant'
import { formatTime } from '../utils/hours'
import SocialLinks from './SocialLinks'

function Footer() {
  return (
    <footer className="border-t border-brand-gold/20 bg-brand-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        {/* Column 1: name, tagline, social icons */}
        <div>
          <h2 className="text-xl font-bold text-brand-gold">{restaurant.name}</h2>
          <p className="mt-2 text-brand-cream/80">{restaurant.tagline}</p>

          {/* NEW: social media icons */}
          <SocialLinks className="mt-4" />
        </div>

        {/* Column 2: contact details */}
        <div>
          <h3 className="font-semibold text-brand-gold">Contact</h3>
          <ul className="mt-2 space-y-1 text-brand-cream/80">
            <li>{restaurant.address}</li>
            <li>
              <a href={`tel:${restaurant.phone.replace(/\s/g, '')}`} className="hover:text-brand-gold">
                {restaurant.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${restaurant.email}`} className="hover:text-brand-gold">
                {restaurant.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: opening hours */}
        <div>
          <h3 className="font-semibold text-brand-gold">Opening Hours</h3>
          <ul className="mt-2 space-y-1 text-brand-cream/80">
            {restaurant.hours.map((h) => (
              <li key={h.day}>
                {h.label}: {h.closed ? 'Closed' : `${formatTime(h.open)} - ${formatTime(h.close)}`}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="border-t border-brand-gold/10 py-4 text-center text-sm text-brand-cream/60">
        © {new Date().getFullYear()} {restaurant.name}. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer