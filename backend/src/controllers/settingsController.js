import Settings from '../models/Settings.js'

// Used only the first time, when no settings exist yet. SAMPLE values the owner will edit.
const defaults = {
  name: 'Walif Restaurant',
  tagline: 'Authentic Ethiopian flavors, served with love',
  phone: '+251 911 000 000',
  email: 'info@example.com',
  address: 'Bole Road, Addis Ababa, Ethiopia',
  hours: [
    { day: 0, label: 'Sunday', open: '09:00', close: '23:00', closed: false },
    { day: 1, label: 'Monday', open: '08:00', close: '22:00', closed: false },
    { day: 2, label: 'Tuesday', open: '08:00', close: '22:00', closed: false },
    { day: 3, label: 'Wednesday', open: '08:00', close: '22:00', closed: false },
    { day: 4, label: 'Thursday', open: '08:00', close: '22:00', closed: false },
    { day: 5, label: 'Friday', open: '08:00', close: '22:00', closed: false },
    { day: 6, label: 'Saturday', open: '09:00', close: '23:00', closed: false },
  ],
}

// Accepts +251911000000, 0911000000, 0911 000 000, 911000000 (or empty).
const phoneOk = (p) => p === '' || /^(\+251|251|0)?[79]\d{8}$/.test(p.replace(/[\s-]/g, ''))
const emailOk = (e) => e === '' || /^\S+@\S+\.\S+$/.test(e)
const urlOk = (u) => u === '' || /^https?:\/\/\S+$/.test(u)

const socialKeys = ['facebook', 'instagram', 'tiktok', 'telegram', 'youtube']

async function getOrCreate() {
  let doc = await Settings.findOne()
  if (!doc) doc = await Settings.create(defaults)
  return doc
}

// GET /api/settings : public
export async function getSettings(req, res, next) {
  try {
    res.json(await getOrCreate())
  } catch (error) {
    next(error)
  }
}

// PUT /api/settings : owner only
export async function updateSettings(req, res, next) {
  try {
    const b = req.body
    const data = {}

    for (const f of ['name', 'tagline', 'address']) {
      if (b[f] !== undefined) data[f] = String(b[f])
    }
    if (b.phone !== undefined) {
      if (!phoneOk(String(b.phone))) return res.status(400).json({ message: 'Enter a valid Ethiopian phone number' })
      data.phone = String(b.phone)
    }
    if (b.email !== undefined) {
      if (!emailOk(String(b.email))) return res.status(400).json({ message: 'Enter a valid email address' })
      data.email = String(b.email)
    }
    if (b.social && typeof b.social === 'object') {
      for (const k of socialKeys) {
        if (b.social[k] === undefined) continue
        if (!urlOk(String(b.social[k]))) {
          return res.status(400).json({ message: `${k} link must start with http:// or https://` })
        }
        data[`social.${k}`] = String(b.social[k])
      }
    }
    if (Array.isArray(b.hours)) {
      data.hours = b.hours.map((h) => ({
        day: Number(h.day),
        label: String(h.label),
        open: String(h.open),
        close: String(h.close),
        closed: Boolean(h.closed),
      }))
    }

    const doc = await getOrCreate()
    doc.set(data)
    await doc.save() // runs schema validation
    res.json(doc)
  } catch (error) {
    next(error)
  }
}