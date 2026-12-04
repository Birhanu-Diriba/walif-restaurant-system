
import mongoose from 'mongoose'

let connectionPromise = null

export async function connectDB() {
  const uri = process.env.MONGODB_URI

  if (!uri) {
    throw new Error('MONGODB_URI is missing')
  }

  // Reuse an existing connection.
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection
  }

  // Reuse an ongoing connection attempt.
  if (mongoose.connection.readyState === 2 && connectionPromise) {
    return connectionPromise
  }

  connectionPromise = mongoose.connect(uri).catch((error) => {
    // Collect individual server errors without exposing credentials.
    const serverEntries = error?.reason?.servers
      ? Array.from(error.reason.servers.entries())
      : []

    const serverDiagnostics = serverEntries.map(([host, server]) => ({
      host,
      serverType: server.type,
      errorName: server.error?.name || null,
      errorCode: server.error?.code || null,
      errorMessage: server.error?.message || null
    }))

    console.error(
      'MongoDB connection diagnostics:',
      JSON.stringify({
        errorName: error.name,
        errorMessage: error.message,
        topologyType: error.reason?.type,
        servers: serverDiagnostics
      }, null, 2)
    )

    connectionPromise = null
    throw error
  })

  return connectionPromise
}
