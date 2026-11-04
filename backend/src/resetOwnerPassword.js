import 'dotenv/config'
import mongoose from 'mongoose'
import { connectDB } from './config/db.js'
import User from './models/User.js'

async function reset() {
  const email = (process.env.OWNER_EMAIL || '').toLowerCase()
  const newPassword = process.env.OWNER_PASSWORD

  if (!email || !newPassword || newPassword.length < 8) {
    throw new Error('Set OWNER_EMAIL and OWNER_PASSWORD (8+ characters) in backend/.env')
  }

  await connectDB()
  const user = await User.findOne({ email })
  if (!user) throw new Error(`No user found with email ${email}`)

  user.password = newPassword // hashed by the pre('save') hook in User.js
  await user.save()
  console.log(`Password updated for ${email}`)
  await mongoose.disconnect()
}

reset().catch((err) => {
  console.error('Reset failed:', err.message)
  process.exit(1)
})