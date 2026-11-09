import mongoose from 'mongoose'
import crypto from 'crypto'

// Short, readable reference like "WL-7K3F9Q" that customers can quote on the phone.
function makeReference() {
  return 'WL-' + crypto.randomBytes(4).toString('hex').toUpperCase().slice(0, 6)
}

const reservationSchema = new mongoose.Schema(
  {
    reference: { type: String, unique: true, default: makeReference },
    name: { type: String, required: [true, 'Name is required'], trim: true, minlength: 2, maxlength: 100 },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      validate: {
        validator: (p) => /^(\+251|251|0)?[79]\d{8}$/.test(p.replace(/[\s-]/g, '')),
        message: 'Enter a valid Ethiopian phone number',
      },
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: '',
      match: [/^(\S+@\S+\.\S+)?$/, 'Enter a valid email address'],
    },
    // Restaurant-local date and time, as text: "YYYY-MM-DD" and "HH:MM" (Africa/Addis_Ababa).
    date: { type: String, required: [true, 'Date is required'], match: [/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD'] },
    time: { type: String, required: [true, 'Time is required'], match: [/^([01]\d|2[0-3]):[0-5]\d$/, 'Use HH:MM'] },
    guests: { type: Number, required: [true, 'Number of guests is required'], min: [1, 'At least 1 guest'], max: [30, 'For more than 30 guests, please call us'] },
    notes: { type: String, trim: true, maxlength: 500, default: '' },
    status: { type: String, enum: ['pending', 'confirmed', 'rejected', 'cancelled'], default: 'pending' },
  },
  { timestamps: true }
)

// Fast lookups for the admin list and for capacity checks.
reservationSchema.index({ date: 1, time: 1 })
reservationSchema.index({ status: 1 })

export default mongoose.model('Reservation', reservationSchema)