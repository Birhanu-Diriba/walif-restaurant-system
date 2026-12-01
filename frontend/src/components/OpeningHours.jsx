import { useSettings } from '../context/SettingsContext'
import { useLanguage } from '../context/LanguageContext'
import { formatTime, isOpenNow, todayIndex } from '../utils/hours'

function OpeningHours() {
  const restaurant = useSettings()
  const { t } = useLanguage()
  const open = isOpenNow(restaurant.hours, restaurant.timezone)
  const today = todayIndex(restaurant.timezone)

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-brand-gold">{t('hours.visit')}</p>
          <h2 className="mt-2 text-3xl font-bold text-brand-cream md:text-4xl">{t('hours.title')}</h2>

          <p
            className={`mt-4 inline-block rounded-full px-4 py-1 text-sm font-semibold ${
              open ? 'bg-brand-green text-white' : 'bg-brand-red text-white'
            }`}
          >
            {open ? t('hours.openNow') : t('hours.closedNow')}
          </p>

          <ul className="mt-6 divide-y divide-brand-gold/10 rounded-xl border border-brand-gold/20 bg-brand-card">
            {restaurant.hours.map((h) => (
              <li
                key={h.day}
                className={`flex justify-between px-5 py-3 ${
                  h.day === today ? 'font-semibold text-brand-gold' : 'text-brand-cream/80'
                }`}
              >
                <span>{t(`day.${h.day}`)}</span>
                <span>{h.closed ? t('common.closed') : `${formatTime(h.open)} - ${formatTime(h.close)}`}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-brand-gold/20 bg-brand-card p-8">
          <h3 className="text-2xl font-semibold text-brand-gold">{t('hours.findUs')}</h3>
          <p className="mt-4 text-brand-cream/80">{restaurant.address}</p>
          <p className="mt-2">
            <a href={`tel:${restaurant.phone.replace(/\s/g, '')}`} className="text-brand-cream hover:text-brand-gold">
              {restaurant.phone}
            </a>
          </p>
          <p className="mt-2">
            <a href={`mailto:${restaurant.email}`} className="text-brand-cream hover:text-brand-gold">
              {restaurant.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

export default OpeningHours