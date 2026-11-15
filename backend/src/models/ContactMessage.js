import mongoose from 'mongoose'

const contactMessageSchema = new mongoose.Schema(
  {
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
    email: { type: String, trim: true, lowercase: true, default: '', match: [/^(\S+@\S+\.\S+)?$/, 'Enter a valid email address'] },
    message: { type: String, required: [true, 'Message is required'], trim: true, minlength: [10, 'Please write at least 10 characters'], maxlength: 2000 },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
)

contactMessageSchema.index({ createdAt: -1 })

export default mongoose.model('ContactMessage', contactMessageSchema)