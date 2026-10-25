import { useState } from 'react'
import { formatCurrency } from '../utils/formatCurrency'

// Shows one dish. If the photo is missing, a gold placeholder is shown instead.
function FoodCard({ item }) {
  // "imageFailed" becomes true if the image file can't be loaded.
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <article className="overflow-hidden rounded-xl border border-brand-gold/20 bg-brand-card">
      {item.image && !imageFailed ? (
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          onError={() => setImageFailed(true)}
          className="h-48 w-full object-cover"
        />
      ) : (
        <div className="flex h-48 items-center justify-center bg-brand-dark text-5xl font-bold text-brand-gold/60">
          {item.name.charAt(0)}
        </div>
      )}

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-brand-gold">{item.name}</h3>
          <p className="whitespace-nowrap font-semibold text-brand-cream">
            {formatCurrency(item.price)}
          </p>
        </div>
        <p className="mt-2 text-sm text-brand-cream/70">{item.description}</p>

        <div className="mt-4 flex items-center justify-between text-xs">
          <span className="rounded-full border border-brand-gold/40 px-3 py-1 text-brand-gold">
            {item.category}
          </span>
          {!item.available && (
            <span className="rounded-full bg-red-900/60 px-3 py-1 text-red-200">
              Unavailable
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

export default FoodCard