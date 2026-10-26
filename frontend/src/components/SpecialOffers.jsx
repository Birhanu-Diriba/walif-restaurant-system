import { offers } from '../data/offers'
import { formatCurrency } from '../utils/formatCurrency'

// Today's date in Addis Ababa as "YYYY-MM-DD" (en-CA gives that format).
function todayInAddis() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Addis_Ababa' }).format(new Date())
}

// An offer shows only if it is switched on and not expired.
function isLive(offer) {
  if (!offer.active) return false
  if (!offer.validUntil) return true
  return offer.validUntil >= todayInAddis()
}

function discountLabel(offer) {
  return offer.discountType === 'percent'
    ? `${offer.discountValue}% OFF`
    : `${formatCurrency(offer.discountValue)} OFF`
}

function SpecialOffers() {
  const liveOffers = offers.filter(isLive)
  if (liveOffers.length === 0) return null

  return (
    <section className="border-y border-brand-gold/20 bg-brand-card">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-brand-gold">Limited time</p>
          <h2 className="mt-2 text-3xl font-bold text-brand-cream md:text-4xl">Special Offers</h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {liveOffers.map((offer) => (
            <article key={offer.id} className="rounded-xl border border-brand-gold/30 bg-brand-dark p-6">
              <span className="inline-block rounded-full bg-brand-red px-3 py-1 text-xs font-bold text-white">
                {discountLabel(offer)}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-brand-gold">{offer.title}</h3>
              <p className="mt-2 text-brand-cream/80">{offer.description}</p>
              {offer.validUntil && (
                <p className="mt-3 text-xs text-brand-cream/60">Valid until {offer.validUntil}</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SpecialOffers