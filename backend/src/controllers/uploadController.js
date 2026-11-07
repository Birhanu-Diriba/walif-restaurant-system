import multer from 'multer'
import { v2 as cloudinary } from 'cloudinary'

const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']

// Keep the file in memory (no files saved on the server disk), max 2 MB, images only.
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (allowedTypes.includes(file.mimetype)) cb(null, true)
    else cb(new Error('Only JPG, PNG or WebP images are allowed'))
  },
})

// Runs multer and turns its errors into clean 400 responses.
export function handleUpload(req, res, next) {
  upload.single('image')(req, res, (err) => {
    if (err) {
      const message =
        err.code === 'LIMIT_FILE_SIZE' ? 'Image is too large (maximum 2 MB)' : err.message
      return res.status(400).json({ message })
    }
    next()
  })
}

// POST /api/upload : owner only
export function uploadImage(req, res, next) {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    return res.status(500).json({ message: 'Image uploads are not configured on the server' })
  }
  if (!req.file) {
    return res.status(400).json({ message: 'No image file received' })
  }

  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET,
  })

  const stream = cloudinary.uploader.upload_stream(
    { folder: 'walif/menu', resource_type: 'image' },
    (error, result) => {
      if (error) return next(error)
      res.status(201).json({ url: result.secure_url })
    }
  )
  stream.end(req.file.buffer)
}