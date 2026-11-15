import mongoose from 'mongoose'
import Reservation from '../models/Reservation.js'
import Settings from '../models/Settings.js'
import { mailConfigured, sendMail } from '../utils/mailer.js'

const TZ = 'Africa/Addis_Ababa'

function todayInAddis() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(new Date())
}

function nowMinutesInAddis() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TZ, hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date())
  const get = (t) => Number(parts.find((p) => p.type === t).value)
  return get('hour') * 60 + get('minute')
}

const toMinutes = (t) => {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}

// Weekday (0 = Sunday) of a YYYY-MM-DD date. Parsing as UTC avoids timezone shifts.
function weekdayOf(dateStr) {
  return new Date(`${dateStr}T00:00:00Z`).getUTCDay()
}

function addDays(dateStr, days) {
  const d = new Date(`${dateStr}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}

const isRealDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(`${s}T00:00:00Z`)) &&
  new Date(`${s}T00:00:00Z`).toISOString().slice(0, 10) === s

// POST /api/reservations : public
export async function createReservation(req, res, next) {
  try {
    const { name, phone, email, date, time, guests, notes } = req.body
    const people = Number(guests)
    const cleanDate = String(date || '')
    const cleanTime = String(time || '')

    if (!isRealDate(cleanDate)) return res.status(400).json({ message: 'Choose a valid date' })
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(cleanTime)) return res.status(400).json({ message: 'Choose a valid time' })
    if (!Number.isInteger(people)) return res.status(400).json({ message: 'Enter the number of guests' })

    const today = todayInAddis()
    if (cleanDate < today) return res.status(400).json({ message: 'The date cannot be in the past' })
    if (cleanDate > addDays(today, 90)) return res.status(400).json({ message: 'Reservations can be requested up to 90 days ahead' })
    if (cleanDate === today && toMinutes(cleanTime) <= nowMinutesInAddis()) {
      return res.status(400).json({ message: 'That time has already passed today' })
    }

    // Opening hours and capacity come from the owner's settings.
    const settings = await Settings.findOne()
    if (settings && settings.hours.length > 0) {
      const day = settings.hours.find((h) => h.day === weekdayOf(cleanDate))
      if (!day || day.closed) {
        return res.status(400).json({ message: 'We are closed on that day. Please choose another date.' })
      }
      if (toMinutes(cleanTime) < toMinutes(day.open) || toMinutes(cleanTime) >= toMinutes(day.close)) {
        return res.status(400).json({ message: `Please choose a time between ${day.open} and ${day.close}.` })
      }
    }

    const normalizedPhone = String(phone || '').replace(/[\s-]/g, '')
    const active = ['pending', 'confirmed']

    // Duplicate: same phone, date and time already requested.
    const duplicate = await Reservation.findOne({
      phone: { $in: [String(phone || '').trim(), normalizedPhone] },
      date: cleanDate, time: cleanTime, status: { $in: active },
    })
    if (duplicate) {
      return res.status(409).json({ message: `You already have a request for this time (reference ${duplicate.reference}).` })
    }

    // Capacity: guests already requested or confirmed at the same slot.
    const capacity = settings?.reservationCapacity ?? 40
    const taken = await Reservation.aggregate([
      { $match: { date: cleanDate, time: cleanTime, status: { $in: active } } },
      { $group: { _id: null, total: { $sum: '$guests' } } },
    ])
    const alreadyBooked = taken[0]?.total || 0
    if (alreadyBooked + people > capacity) {
      return res.status(409).json({ message: 'Sorry, that time is fully booked. Please choose another time or call us.' })
    }

    const reservation = await Reservation.create({ name, phone, email, date: cleanDate, time: cleanTime, guests: people, notes })

    // Notify the owner by email. Never block or fail the customer's request because of it.
    if (mailConfigured() && process.env.NOTIFY_EMAIL) {
      sendMail({
        to: process.env.NOTIFY_EMAIL,
        subject: `New reservation request ${reservation.reference}`,
        text:
          `${reservation.name} (${reservation.phone}) requests a table for ` +
          `${reservation.guests} on ${reservation.date} at ${reservation.time}.\n` +
          (reservation.notes ? `Notes: ${reservation.notes}\n` : '') +
          `Status: pending. Open the dashboard to confirm or reject.`,
        replyTo: reservation.email || undefined,
      }).catch((err) => console.error('Reservation email failed:', err.message))
    }

    res.status(201).json({
      message: 'Request received. This is not a confirmed booking yet. The restaurant will contact you to confirm.',
      reference: reservation.reference,
      status: reservation.status,
    })
  } catch (error) {
    next(error)
  }
}

// GET /api/reservations : owner only. Optional ?status=pending
export async function listReservations(req, res, next) {
  try {
    const filter = {}
    if (['pending', 'confirmed', 'rejected', 'cancelled'].includes(req.query.status)) filter.status = req.query.status
    res.json(await Reservation.find(filter).sort({ date: 1, time: 1 }))
  } catch (error) {
    next(error)
  }
}

// PATCH /api/reservations/:id/status : owner only
export async function updateReservationStatus(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid reservation id' })
    const { status } = req.body
    if (!['pending', 'confirmed', 'rejected', 'cancelled'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' })
    }
    const doc = await Reservation.findByIdAndUpdate(req.params.id, { status }, { returnDocument: 'after' })
    if (!doc) return res.status(404).json({ message: 'Reservation not found' })
    res.json(doc)
  } catch (error) {
    next(error)
  }
}