import 'dotenv/config'
import mongoose from 'mongoose'
import { connectDB } from './config/db.js'
import User from './models/User.js'

async function createOwner() {
  const { OWNER_NAME, OWNER_EMAIL, OWNER_PASSWORD } = process.env

  if (!OWNER_NAME || !OWNER_EMAIL || !OWNER_PASSWORD) {
    throw new Error('Set OWNER_NAME, OWNER_EMAIL and OWNER_PASSWORD in backend/.env')
  }

  await connectDB()

  // Do not create a second account with the same email.
  const existing = await User.findOne({ email: OWNER_EMAIL.toLowerCase() })
  if (existing) {
    console.log('An account with this email already exists. Nothing changed.')
  } else {
    // The password is hashed automatically by the pre('save') hook in User.js.
    await User.create({
      name: OWNER_NAME,
      email: OWNER_EMAIL,
      password: OWNER_PASSWORD,
      role: 'owner',
    })
    console.log(`Owner account created for ${OWNER_EMAIL}`)
  }

  await mongoose.disconnect()
}

createOwner().catch((err) => {
  console.error('Could not create owner:', err.message)
  process.exit(1)
})