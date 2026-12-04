
import 'dotenv/config'
import app from './app.js'

const PORT = Number(process.env.PORT) || 5000
const HOST = '0.0.0.0'

// Start the HTTP server independently of MongoDB.
// Database-dependent routes connect through the middleware in app.js.
const server = app.listen(PORT, HOST, () => {
  console.log(`Walif Restaurant API listening on ${HOST}:${PORT}`)
})

server.on('error', (error) => {
  console.error('Failed to start server:', error)
  process.exit(1)
})
