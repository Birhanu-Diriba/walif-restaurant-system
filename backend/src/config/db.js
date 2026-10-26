import mongoose from 'mongoose'

// Opens the connection to MongoDB using the address stored in .env.
export async function connectDB() {
  const uri = process.env.MONGODB_URI

  // Fail early with a clear message if the setting is missing.
  if (!uri) {
    throw new Error('MONGODB_URI is missing from backend/.env')
  }

  const conn = await mongoose.connect(uri)
  // Log only the host and database name, never the password.
  console.log(`MongoDB connected: ${conn.connection.host} / ${conn.connection.name}`)
}