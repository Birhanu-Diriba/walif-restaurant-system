import mongoose from 'mongoose'

const hourSchema = new mongoose.Schema(
  {
    day: { type: Number, min: 0, max: 6, required: true }, // 0 = Sunday
    label: { type: String, required: true },
    open: { type: String, match: [/^([01]\d|2[0-3]):[0-5]\d$/, 'Use HH:MM, e.g. 08:00'], default: '08:00' },
    close: { type: String, match: [/^([01]\d|2[0-3]):[0-5]\d$/, 'Use HH:MM, e.g. 22:00'], default: '22:00' },
    closed: { type: Boolean, default: false },
  },
  { _id: false }
)

const settingsSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Restaurant name is required'], trim: true, maxlength: 100 },
    tagline: { type: String, trim: true, maxlength: 200, default: '' },
    phone: { type: String, trim: true, default: '' },
    email: { type: String, trim: true, lowercase: true, default: '' },
    address: { type: String, trim: true, maxlength: 300, default: '' },
    timezone: { type: String, default: 'Africa/Addis_Ababa' },
        // Maximum guests the restaurant can seat at one reservation time slot.
    reservationCapacity: { type: Number, default: 40, min: [1, 'Capacity must be at least 1'] },
    
    social: {
      facebook: { type: String, trim: true, default: '' },
      instagram: { type: String, trim: true, default: '' },
      tiktok: { type: String, trim: true, default: '' },
      telegram: { type: String, trim: true, default: '' },
      youtube: { type: String, trim: true, default: '' },
    },
    hours: { type: [hourSchema], default: [] },
  },
  { timestamps: true }
)

export default mongoose.model('Settings', settingsSchema)