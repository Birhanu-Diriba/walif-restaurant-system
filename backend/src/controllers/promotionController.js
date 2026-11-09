import mongoose from 'mongoose'
import Promotion from '../models/Promotion.js'

const allowed = ['title', 'description', 'discountType', 'discountValue', 'active', 'validUntil']

function pick(body) {
  const data = {}
  for (const f of allowed) if (body[f] !== undefined) data[f] = body[f]
  if (data.discountValue !== undefined) {
    data.discountValue = Math.round(Number(data.discountValue) * 100) / 100
  }
  return data
}

// Today's date in Addis Ababa as YYYY-MM-DD.
function todayInAddis() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Addis_Ababa' }).format(new Date())
}

// GET /api/promotions : public, only live offers
export async function getLivePromotions(req, res, next) {
  try {
    const today = todayInAddis()
    const list = await Promotion.find({
      active: true,
      $or: [{ validUntil: '' }, { validUntil: { $gte: today } }],
    }).sort({ createdAt: -1 })
    res.json(list)
  } catch (error) {
    next(error)
  }
}

// GET /api/promotions/all : owner only, everything
export async function getAllPromotions(req, res, next) {
  try {
    res.json(await Promotion.find().sort({ createdAt: -1 }))
  } catch (error) {
    next(error)
  }
}

// POST /api/promotions : owner only
export async function createPromotion(req, res, next) {
  try {
    res.status(201).json(await Promotion.create(pick(req.body)))
  } catch (error) {
    next(error)
  }
}

// PUT /api/promotions/:id : owner only
export async function updatePromotion(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid offer id' })
    }
    const doc = await Promotion.findById(req.params.id)
    if (!doc) return res.status(404).json({ message: 'Offer not found' })
    doc.set(pick(req.body))
    await doc.save() // runs all validation, including the percent check
    res.json(doc)
  } catch (error) {
    next(error)
  }
}

// DELETE /api/promotions/:id : owner only
export async function deletePromotion(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid offer id' })
    }
    const doc = await Promotion.findByIdAndDelete(req.params.id)
    if (!doc) return res.status(404).json({ message: 'Offer not found' })
    res.json({ message: 'Offer deleted' })
  } catch (error) {
    next(error)
  }
}