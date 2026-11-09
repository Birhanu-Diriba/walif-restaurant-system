import mongoose from 'mongoose'

// Today's date in Addis Ababa as YYYY-MM-DD.
function todayInAddis() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Addis_Ababa' }).format(new Date())
}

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

promotionSchema.pre('validate', function () {
  // A percent discount cannot exceed 100.
  if (this.discountType === 'percent' && this.discountValue > 100) {
    this.invalidate('discountValue', 'Percent discount cannot be more than 100')
  }
  // Reject a past end date, but only when the date is new or being changed.
  // This way you can still switch an already-expired offer on or off.
  if (this.validUntil && (this.isNew || this.isModified('validUntil'))) {
    if (this.validUntil < todayInAddis()) {
      this.invalidate('validUntil', 'The end date cannot be in the past')
    }
  }
})

export default mongoose.model('Promotion', promotionSchema)