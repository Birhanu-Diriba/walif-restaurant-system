
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'

import { connectDB } from './config/db.js'

import menuRoutes from './routes/menuRoutes.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'
import authRoutes from './routes/authRoutes.js'
import uploadRoutes from './routes/uploadRoutes.js'
import settingsRoutes from './routes/settingsRoutes.js'
import promotionRoutes from './routes/promotionRoutes.js'
import reservationRoutes from './routes/reservationRoutes.js'
import contactRoutes from './routes/contactRoutes.js'

const app = express()

// Security middleware
app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: 'cross-origin'
    }
  })
)

// CORS configuration
app.use(cors({
  origin: process.env.CLIENT_URL
}))

// Parse JSON request bodies
app.use(express.json())

// Health check (does not require MongoDB)
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Walif Restaurant API is running'
  })
})

// Connect to MongoDB before accessing database-dependent routes
app.use(async (req, res, next) => {
  try {
    await connectDB()
    next()
  } catch (error) {
    next(error)
  }
})

// API routes
app.use('/api/upload', uploadRoutes)
app.use('/api/promotions', promotionRoutes)
app.use('/api/menu', menuRoutes)
app.use('/api/settings', settingsRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/reservations', reservationRoutes)
app.use('/api/contact', contactRoutes)

// Error handling (must come last)
app.use(notFound)
app.use(errorHandler)

export default app
