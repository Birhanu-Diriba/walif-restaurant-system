import { Router } from 'express'
import { handleUpload, uploadImage } from '../controllers/uploadController.js'
import { protect, restrictTo } from '../middleware/auth.js'

const router = Router()

// Order matters: check login first, then read the file, then upload it.
router.post('/', protect, restrictTo('owner'), handleUpload, uploadImage)

export default router