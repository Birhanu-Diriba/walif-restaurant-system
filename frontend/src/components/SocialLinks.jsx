import { FaFacebookF, FaInstagram, FaTiktok, FaTelegramPlane, FaYoutube } from 'react-icons/fa'
import { restaurant } from '../config/restaurant'

// Each platform: the icon component and a readable name for screen readers.
const platforms = {
  facebook: { Icon: FaFacebookF, label: 'Facebook' },
  instagram: { Icon: FaInstagram, label: 'Instagram' },
  tiktok: { Icon: FaTiktok, label: 'TikTok' },
  telegram: { Icon: FaTelegramPlane, label: 'Telegram' },
  youtube: { Icon: FaYoutube, label: 'YouTube' },
}

function SocialLinks({ className = '' }) {
  // Keep only platforms that have a link filled in and that we know how to draw.
  const active = Object.entries(restaurant.social || {}).filter(
    ([name, url]) => url && platforms[name]
  )

  if (active.length === 0) return null

  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {active.map(([name, url]) => {
        const { Icon, label } = platforms[name]
        return (
          <li key={name}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${restaurant.name} on ${label}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-gold/40 text-brand-gold transition hover:bg-brand-gold hover:text-brand-dark"
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export default SocialLinks