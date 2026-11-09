import mongoose from 'mongoose'

const promotionSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Title is required'], trim: true, maxlength: 100 },
    description: { type: String, trim: true, maxlength: 300, default: '' },
    discountType: { type: String, enum: ['amount', 'percent'], required: true },
    // amount = ETB off, percent = 1 to 100
    discountValue: { type: Number, required: [true, 'Discount value is required'], min: [0.01, 'Discount must be above 0'] },
    active: { type: Boolean, default: true },
    // Last valid day, "YYYY-MM-DD" (Addis Ababa date). Empty = no end date.
    validUntil: {
      type: String,
      default: '',
      match: [/^(\d{4}-\d{2}-\d{2})?$/, 'Use the format YYYY-MM-DD'],
    },
  },
  { timestamps: true }
)

// A percent discount cannot exceed 100.
promotionSchema.pre('validate', function () {
  if (this.discountType === 'percent' && this.discountValue > 100) {
    this.invalidate('discountValue', 'Percent discount cannot be more than 100')
  }
})

export default mongoose.model('Promotion', promotionSchema)