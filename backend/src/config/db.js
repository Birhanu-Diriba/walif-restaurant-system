
import mongoose from 'mongoose'

let connectionPromise = null

export async function connectDB() {
  const uri = process.env.MONGODB_URI

  if (!uri) {
    throw new Error('MONGODB_URI is missing')
  }

  // Reuse an existing MongoDB connection.
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection
  }

  // Reuse an ongoing connection attempt.
  if (mongoose.connection.readyState === 2 && connectionPromise) {
    return connectionPromise
  }

  // Create a new connection.
  connectionPromise = mongoose.connect(uri).catch((error) => {
    connectionPromise = null
    throw error
  })

  return connectionPromise
}
