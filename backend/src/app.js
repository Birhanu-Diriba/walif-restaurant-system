import express from 'express'
import cors from 'cors'
import menuRoutes from './routes/menuRoutes.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'
import authRoutes from './routes/authRoutes.js'
import uploadRoutes from './routes/uploadRoutes.js'
import settingsRoutes from './routes/settingsRoutes.js'
import promotionRoutes from './routes/promotionRoutes.js'
import reservationRoutes from './routes/reservationRoutes.js'
import contactRoutes from './routes/contactRoutes.js'
import helmet from 'helmet'
const app = express()
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }))
app.use(cors({ origin: process.env.CLIENT_URL }))
app.use(express.json())
app.use('/api/upload', uploadRoutes)
app.use('/api/promotions', promotionRoutes)
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Walif Restaurant API is running' })
})

// All menu routes live under /api/menu
app.use('/api/menu', menuRoutes)
app.use('/api/settings', settingsRoutes)
app.use('/api/auth', authRoutes)

app.use('/api/promotions', promotionRoutes)
app.use('/api/reservations', reservationRoutes)
app.use('/api/contact', contactRoutes)
// These two MUST come last.
app.use(notFound)
app.use(errorHandler)

export default app