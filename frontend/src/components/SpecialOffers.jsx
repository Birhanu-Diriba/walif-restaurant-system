import { useEffect, useState } from 'react'
import { fetchPromotions } from '../services/api'
import { formatCurrency } from '../utils/formatCurrency'
import { useLanguage } from '../context/LanguageContext'

function SpecialOffers() {
  const { t } = useLanguage()
  const [offers, setOffers] = useState([])

  useEffect(() => {
    fetchPromotions()
      .then(setOffers)
      .catch(() => setOffers([]))
  }, [])

  if (offers.length === 0) return null

  const label = (o) =>
    o.discountType === 'percent'
      ? `${o.discountValue}% ${t('offers.off')}`
      : `${formatCurrency(o.discountValue)} ${t('offers.off')}`

  return (
    <section className="border-y border-brand-gold/20 bg-brand-card">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-brand-gold">{t('offers.eyebrow')}</p>
          <h2 className="mt-2 text-3xl font-bold text-brand-cream md:text-4xl">{t('offers.title')}</h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {offers.map((offer) => (
            <article key={offer._id} className="rounded-xl border border-brand-gold/30 bg-brand-dark p-6">
              <span className="inline-block rounded-full bg-brand-red px-3 py-1 text-xs font-bold text-white">
                {label(offer)}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-brand-gold">{offer.title}</h3>
              {offer.description && <p className="mt-2 text-brand-cream/80">{offer.description}</p>}
              {offer.validUntil && (
                <p className="mt-3 text-xs text-brand-cream/60">{t('offers.until')} {offer.validUntil}</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SpecialOffers