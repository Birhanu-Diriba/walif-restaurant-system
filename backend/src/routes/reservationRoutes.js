import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import {
  createReservation,
  listReservations,
  updateReservationStatus,
} from '../controllers/reservationController.js'
import { protect, restrictTo } from '../middleware/auth.js'

const router = Router()

// Max 10 requests per IP per hour on the public form.
const publicLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many requests. Please try again later or call us.' },
})

router.post('/', publicLimiter, createReservation)
router.get('/', protect, restrictTo('owner'), listReservations)
router.patch('/:id/status', protect, restrictTo('owner'), updateReservationStatus)

export default router