import { restaurant } from '../config/restaurant'
import { formatTime, isOpenNow, todayIndex } from '../utils/hours'

function OpeningHours() {
  const open = isOpenNow(restaurant.hours, restaurant.timezone)
  const today = todayIndex(restaurant.timezone)

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid gap-10 md:grid-cols-2">
        {/* Left: hours table */}
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-brand-gold">Visit us</p>
          <h2 className="mt-2 text-3xl font-bold text-brand-cream md:text-4xl">Opening Hours</h2>

          <p
            className={`mt-4 inline-block rounded-full px-4 py-1 text-sm font-semibold ${
              open ? 'bg-brand-green text-white' : 'bg-brand-red text-white'
            }`}
          >
            {open ? 'Open now' : 'Closed now'}
          </p>

          <ul className="mt-6 divide-y divide-brand-gold/10 rounded-xl border border-brand-gold/20 bg-brand-card">
            {restaurant.hours.map((h) => (
              <li
                key={h.day}
                className={`flex justify-between px-5 py-3 ${
                  h.day === today ? 'font-semibold text-brand-gold' : 'text-brand-cream/80'
                }`}
              >
                <span>{h.label}</span>
                <span>
                  {h.closed ? 'Closed' : `${formatTime(h.open)} - ${formatTime(h.close)}`}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: contact details */}
        <div className="rounded-xl border border-brand-gold/20 bg-brand-card p-8">
          <h3 className="text-2xl font-semibold text-brand-gold">Find Us</h3>
          <p className="mt-4 text-brand-cream/80">{restaurant.address}</p>
          <p className="mt-2">
            <a
              href={`tel:${restaurant.phone.replace(/\s/g, '')}`}
              className="text-brand-cream hover:text-brand-gold"
            >
              {restaurant.phone}
            </a>
          </p>
          <p className="mt-2">
            <a href={`mailto:${restaurant.email}`} className="text-brand-cream hover:text-brand-gold">
              {restaurant.email}
            </a>
          </p>
          <p className="mt-6 text-xs text-brand-cream/50">
            Sample details. The owner will enter the real address, phone, and hours.
          </p>
        </div>
      </div>
    </section>
  )
}

export default OpeningHours