import 'dotenv/config'
import mongoose from 'mongoose'
import { connectDB } from './config/db.js'
import MenuItem from './models/MenuItem.js'

// SAMPLE dishes and sample prices (ETB). The owner will edit these.
const items = [
  { name: 'Doro Wat', category: 'Meat', description: 'Spicy chicken stew with a boiled egg, served with enjera.', price: 450, image: '/images/doro-wat.jpg', featured: true },
  { name: 'Siga Wat', category: 'Meat', description: 'Tender beef in rich berbere sauce, served with enjera.', price: 420, image: '/images/siga-wat.jpg' },
  { name: 'Kitfo', category: 'Meat', description: 'Minced beef with mitmita and spiced butter.', price: 480, image: '/images/kitfo.jpg', featured: true },
  { name: 'Tibs', category: 'Meat', description: 'Sauteed beef cubes with onions and peppers.', price: 400, image: '/images/tibs.jpg', featured: true },
  { name: 'Shiro Wat', category: 'Vegetarian', description: 'Smooth chickpea stew with garlic and berbere.', price: 220, image: '/images/shiro.jpg' },
  { name: 'Misir Wat', category: 'Vegetarian', description: 'Red lentils in spicy berbere sauce.', price: 220, image: '/images/misir-wat.jpg' },
  { name: 'Beyaynetu', category: 'Vegetarian', description: 'Fasting platter of vegetable dishes on enjera.', price: 320, image: '/images/beyaynetu.jpg', featured: true },
  { name: 'Firfir', category: 'Breakfast', description: 'Shredded enjera in spicy berbere sauce.', price: 180, image: '/images/firfir.jpg' },
  { name: 'Chechebsa', category: 'Breakfast', description: 'Fried flatbread with spiced butter and berbere.', price: 170, image: '/images/chechebsa.jpg', available: false },
  { name: 'Ful', category: 'Breakfast', description: 'Slow-cooked fava beans with onion and tomato.', price: 150, image: '/images/ful.jpg' },
  { name: 'Buna (Ethiopian Coffee)', category: 'Drinks', description: 'Freshly roasted Ethiopian coffee.', price: 60, image: '/images/buna.jpg' },
  { name: 'Tej', category: 'Drinks', description: 'Traditional Ethiopian honey wine.', price: 150, image: '/images/tej.jpg' },
]

async function seed() {
  await connectDB()
  await MenuItem.deleteMany({}) // clear old items so running twice doesn't duplicate
  const created = await MenuItem.insertMany(items)
  console.log(`Seeded ${created.length} menu items`)
  await mongoose.disconnect()
}

seed().catch((err) => {
  console.error('Seed failed:', err.message)
  process.exit(1)
})