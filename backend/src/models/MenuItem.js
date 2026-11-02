import mongoose from 'mongoose'

const menuItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Dish name is required'],
      trim: true,
      maxlength: 100,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: '',
    },
    // Money is stored as a plain number in ETB, never as text like "450 ETB".
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    image: { type: String, default: '' }, // later: an image-service web address
    available: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true } // Mongoose adds createdAt and updatedAt automatically
)

// An index makes searching and filtering by category faster.
menuItemSchema.index({ category: 1 })

export default mongoose.model('MenuItem', menuItemSchema)