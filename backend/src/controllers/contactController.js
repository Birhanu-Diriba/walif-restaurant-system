import mongoose from 'mongoose'
import ContactMessage from '../models/ContactMessage.js'
import { mailConfigured, sendMail } from '../utils/mailer.js'

// POST /api/contact : public
export async function createMessage(req, res, next) {
  try {
    const { name, phone, email, message } = req.body
    const doc = await ContactMessage.create({ name, phone, email, message })

    // Email the owner, but never fail the customer's request because of it.
    if (mailConfigured() && process.env.NOTIFY_EMAIL) {
      sendMail({
        to: process.env.NOTIFY_EMAIL,
        subject: `New contact message from ${doc.name}`,
        text: `${doc.name} (${doc.phone}${doc.email ? ', ' + doc.email : ''}) wrote:\n\n${doc.message}`,
        replyTo: doc.email || undefined,
      }).catch((err) => console.error('Contact email failed:', err.message))
    }

    res.status(201).json({ message: 'Thank you. Your message has been received.' })
  } catch (error) {
    next(error)
  }
}

// GET /api/contact : owner only
export async function listMessages(req, res, next) {
  try {
    res.json(await ContactMessage.find().sort({ createdAt: -1 }))
  } catch (error) {
    next(error)
  }
}

// PATCH /api/contact/:id/read : owner only
export async function setRead(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid id' })
    const doc = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { read: Boolean(req.body.read) },
      { returnDocument: 'after' }
    )
    if (!doc) return res.status(404).json({ message: 'Message not found' })
    res.json(doc)
  } catch (error) {
    next(error)
  }
}