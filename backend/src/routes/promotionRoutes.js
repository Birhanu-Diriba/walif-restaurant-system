import { Router } from 'express'
import {
  getLivePromotions,
  getAllPromotions,
  createPromotion,
  updatePromotion,
  deletePromotion,
} from '../controllers/promotionController.js'
import { protect, restrictTo } from '../middleware/auth.js'

const router = Router()

router.get('/', getLivePromotions)

// "/all" must come before "/:id" routes.
router.get('/all', protect, restrictTo('owner'), getAllPromotions)
router.post('/', protect, restrictTo('owner'), createPromotion)
router.put('/:id', protect, restrictTo('owner'), updatePromotion)
router.delete('/:id', protect, restrictTo('owner'), deletePromotion)

export default router