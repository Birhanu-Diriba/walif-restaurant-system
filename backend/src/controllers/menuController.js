import MenuItem from '../models/MenuItem.js'

// GET /api/menu : public. Returns all menu items, newest categories first by name.
export async function getMenuItems(req, res, next) {
  try {
    const items = await MenuItem.find().sort({ category: 1, name: 1 })
    res.json(items)
  } catch (error) {
    next(error) // hand the error to our central error handler
  }
}