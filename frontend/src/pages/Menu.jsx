import { useState } from 'react'
import FoodCard from '../components/FoodCard'
import { menuItems } from '../data/menuItems'

// Build the category list from the data, so new categories appear automatically.
const categories = ['All', ...new Set(menuItems.map((item) => item.category))]

function Menu() {
  // The page remembers which category and which search text are selected.
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [search, setSearch] = useState('')

  // Keep only the dishes that match BOTH the category and the search text.
  const visibleItems = menuItems.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory
    const text = search.trim().toLowerCase()
    const matchesSearch =
      text === '' ||
      item.name.toLowerCase().includes(text) ||
      item.description.toLowerCase().includes(text)
    return matchesCategory && matchesSearch
  })

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-bold text-brand-gold">Our Menu</h1>
      <p className="mt-2 text-brand-cream/70">
        Sample menu and sample prices (ETB). The owner can edit these.
      </p>

      {/* Search box */}
      <div className="mt-8">
        <label htmlFor="menu-search" className="sr-only">
          Search the menu
        </label>
        <input
          id="menu-search"
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search dishes, e.g. wat, tibs, coffee..."
          className="w-full rounded-lg border border-brand-gold/30 bg-brand-card px-4 py-3 text-brand-cream placeholder:text-brand-cream/50 focus:border-brand-gold focus:outline-none"
        />
      </div>

      {/* Category buttons */}
      <div className="mt-4 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            aria-pressed={selectedCategory === category}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              selectedCategory === category
                ? 'border-brand-gold bg-brand-gold text-brand-dark'
                : 'border-brand-gold/40 text-brand-gold hover:bg-brand-gold/10'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Results */}
      {visibleItems.length > 0 ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <p className="mt-10 rounded-lg border border-brand-gold/20 bg-brand-card p-6 text-center text-brand-cream/70">
          No dishes found. Try a different word or choose another category.
        </p>
      )}
    </section>
  )
}

export default Menu