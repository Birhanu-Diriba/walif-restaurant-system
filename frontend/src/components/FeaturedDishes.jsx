import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import FoodCard from './FoodCard'
import { fetchMenuItems } from '../services/api'
import { useLanguage } from '../context/LanguageContext'

function FeaturedDishes() {
  const { t } = useLanguage()
  const [featured, setFeatured] = useState([])

  useEffect(() => {
    fetchMenuItems()
      .then((items) => setFeatured(items.filter((i) => i.featured && i.available)))
      .catch(() => setFeatured([]))
  }, [])

  if (featured.length === 0) return null

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-gold">{t('featured.eyebrow')}</p>
        <h2 className="mt-2 text-3xl font-bold text-brand-cream md:text-4xl">{t('featured.title')}</h2>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((item) => (
          <FoodCard key={item._id} item={item} />
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          to="/menu"
          className="inline-block rounded-lg border border-brand-gold px-8 py-3 font-semibold text-brand-gold transition hover:bg-brand-gold hover:text-brand-dark"
        >
          {t('featured.seeFull')}
        </Link>
      </div>
    </section>
  )
}

export default FeaturedDishes