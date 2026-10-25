import FoodCard from '../components/FoodCard'
import { menuItems } from '../data/menuItems'

function Menu() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-bold text-brand-gold">Our Menu</h1>
      <p className="mt-2 text-brand-cream/70">
        Sample menu and sample prices (ETB). The owner can edit these.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {menuItems.map((item) => (
          <FoodCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}

export default Menu