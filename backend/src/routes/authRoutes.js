import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { login } from '../controllers/authController.js'
import { protect } from '../middleware/auth.js'

// 5 failed logins per IP per 15 minutes. Successful logins are not counted.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many login attempts. Please try again in 15 minutes.' },
})

const router = Router()

// Public login, protected by the rate limiter
router.post('/login', loginLimiter, login)

// Get logged-in user
router.get('/me', protect, (req, res) => {
  res.status(200).json({
    success: true,
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
    },
  })
})

export default router