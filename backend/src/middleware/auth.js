import jwt from 'jsonwebtoken'
import User from '../models/User.js'

// Requires a valid token: "Authorization: Bearer <token>"
export async function protect(req, res, next) {
  try {
    const header = req.headers.authorization || ''
    const token = header.startsWith('Bearer ') ? header.slice(7) : null

    if (!token) {
      return res.status(401).json({ message: 'Not logged in' })
    }

    // Throws if the token is fake or expired.
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    const user = await User.findById(decoded.id)
    if (!user) {
      return res.status(401).json({ message: 'Account no longer exists' })
    }

    req.user = user // later code can see who is calling
    next()
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' })
  }
}

// Allows only certain roles, e.g. restrictTo('owner').
export function restrictTo(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'You do not have permission' })
    }
    next()
  }
}