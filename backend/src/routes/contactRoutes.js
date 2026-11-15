import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { createMessage, listMessages, setRead } from '../controllers/contactController.js'
import { protect, restrictTo } from '../middleware/auth.js'

const router = Router()

const limiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many messages. Please try again later or call us.' },
})

router.post('/', limiter, createMessage)
router.get('/', protect, restrictTo('owner'), listMessages)
router.patch('/:id/read', protect, restrictTo('owner'), setRead)

export default router