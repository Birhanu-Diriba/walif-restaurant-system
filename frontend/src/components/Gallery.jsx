import { useEffect, useState } from 'react'
import { galleryImages } from '../data/gallery'

function Gallery() {
  // Which photo is open in the big view (null = none).
  const [selected, setSelected] = useState(null)
  // Photos that failed to load show a placeholder.
  const [failed, setFailed] = useState([])

  // Close the big view with the Escape key.
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  if (galleryImages.length === 0) return null

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-gold">Our Gallery</p>
        <h2 className="mt-2 text-3xl font-bold text-brand-cream md:text-4xl">A Taste of Walif</h2>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
        {galleryImages.map((img) => (
          <button
            key={img.id}
            type="button"
            onClick={() => !failed.includes(img.id) && setSelected(img)}
            aria-label={`Open photo: ${img.alt}`}
            className="overflow-hidden rounded-xl border border-brand-gold/20 bg-brand-card"
          >
            {failed.includes(img.id) ? (
              <div className="flex h-40 items-center justify-center text-4xl text-brand-gold/50 md:h-56">
                ✦
              </div>
            ) : (
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                onError={() => setFailed((prev) => [...prev, img.id])}
                className="h-40 w-full object-cover transition hover:scale-105 md:h-56"
              />
            )}
          </button>
        ))}
      </div>

      {/* Big view (lightbox) */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.alt}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
        >
          <button
            type="button"
            onClick={() => setSelected(null)}
            aria-label="Close photo"
            className="absolute right-4 top-4 rounded-full bg-brand-card px-4 py-2 text-brand-cream"
          >
            ✕
          </button>
          <img
            src={selected.src}
            alt={selected.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-full rounded-lg"
          />
        </div>
      )}
    </section>
  )
}

export default Gallery