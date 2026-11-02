import express from 'express'
import cors from 'cors'
import menuRoutes from './routes/menuRoutes.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'

const app = express()

app.use(cors({ origin: process.env.CLIENT_URL }))
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Walif Restaurant API is running' })
})

// All menu routes live under /api/menu
app.use('/api/menu', menuRoutes)

// These two MUST come last.
app.use(notFound)
app.use(errorHandler)

export default app