import mongoose from 'mongoose'
import MenuItem from '../models/MenuItem.js'

// Only these fields may be set by a client. Anything else is ignored,
// so nobody can sneak in _id, createdAt, etc.
const allowedFields = ['name', 'category', 'description', 'price', 'image', 'available', 'featured']

function pickAllowed(body) {
  const data = {}
  for (const field of allowedFields) {
    if (body[field] !== undefined) data[field] = body[field]
  }
  return data
}

// GET /api/menu : public
export async function getMenuItems(req, res, next) {
  try {
    const items = await MenuItem.find().sort({ category: 1, name: 1 })
    res.json(items)
  } catch (error) {
    next(error)
  }
}

// POST /api/menu : owner only
export async function createMenuItem(req, res, next) {
  try {
    const item = await MenuItem.create(pickAllowed(req.body))
    res.status(201).json(item)
  } catch (error) {
    next(error)
  }
}

// PUT /api/menu/:id : owner only
export async function updateMenuItem(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid dish id' })
    }
    const item = await MenuItem.findByIdAndUpdate(req.params.id, pickAllowed(req.body), {
      new: true, // return the updated version
      runValidators: true, // apply schema rules (price >= 0, etc.)
    })
    if (!item) return res.status(404).json({ message: 'Dish not found' })
    res.json(item)
  } catch (error) {
    next(error)
  }
}

// DELETE /api/menu/:id : owner only
export async function deleteMenuItem(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid dish id' })
    }
    const item = await MenuItem.findByIdAndDelete(req.params.id)
    if (!item) return res.status(404).json({ message: 'Dish not found' })
    res.json({ message: 'Dish deleted' })
  } catch (error) {
    next(error)
  }
}