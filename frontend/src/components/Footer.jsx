import { useSettings } from '../context/SettingsContext'
import { useLanguage } from '../context/LanguageContext'
import { formatTime } from '../utils/hours'
import SocialLinks from './SocialLinks'

function Footer() {
  const restaurant = useSettings()
  const { t } = useLanguage()

  return (
    <footer className="border-t border-brand-gold/20 bg-brand-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <h2 className="text-xl font-bold text-brand-gold">{restaurant.name}</h2>
          <p className="mt-2 text-brand-cream/80">{restaurant.tagline}</p>
          <SocialLinks className="mt-4" />
        </div>

        <div>
          <h3 className="font-semibold text-brand-gold">{t('footer.contact')}</h3>
          <ul className="mt-2 space-y-1 text-brand-cream/80">
            <li>{restaurant.address}</li>
            <li>
              <a href={`tel:${restaurant.phone.replace(/\s/g, '')}`} className="hover:text-brand-gold">{restaurant.phone}</a>
            </li>
            <li>
              <a href={`mailto:${restaurant.email}`} className="hover:text-brand-gold">{restaurant.email}</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-brand-gold">{t('footer.hours')}</h3>
          <ul className="mt-2 space-y-1 text-brand-cream/80">
            {restaurant.hours.map((h) => (
              <li key={h.day}>
                {t(`day.${h.day}`)}: {h.closed ? t('common.closed') : `${formatTime(h.open)} - ${formatTime(h.close)}`}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="border-t border-brand-gold/10 py-4 text-center text-sm text-brand-cream/60">
        © {new Date().getFullYear()} {restaurant.name}. {t('footer.rights')}
      </p>
    </footer>
  )
}

export default Footer