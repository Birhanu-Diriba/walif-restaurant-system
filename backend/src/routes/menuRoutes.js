import { Router } from 'express'
import {
  getMenuItems,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} from '../controllers/menuController.js'
import { protect, restrictTo } from '../middleware/auth.js'

const router = Router()

// Public: customers read the menu.
router.get('/', getMenuItems)

// Owner only: everything below requires a valid owner token.
router.post('/', protect, restrictTo('owner'), createMenuItem)
router.put('/:id', protect, restrictTo('owner'), updateMenuItem)
router.delete('/:id', protect, restrictTo('owner'), deleteMenuItem)

export default router