
import { Router } from 'express'
import { login } from '../controllers/authController.js'
import { protect } from '../middleware/auth.js'

const router = Router()

// Public login
router.post('/login', login)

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
