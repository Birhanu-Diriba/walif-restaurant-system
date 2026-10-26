// Helpers for opening hours. All times use the restaurant's own timezone,
// not the visitor's, so "open now" is correct for someone abroad too.

// Convert "HH:MM" to minutes since midnight, e.g. "08:30" -> 510.
function toMinutes(time) {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

// Format "HH:MM" (24h) as "8:30 AM" for display.
export function formatTime(time) {
  const [h, m] = time.split(':').map(Number)
  const suffix = h >= 12 ? 'PM' : 'AM'
  const hour12 = h % 12 === 0 ? 12 : h % 12
  return `${hour12}:${String(m).padStart(2, '0')} ${suffix}`
}

// Current weekday (0-6) and minutes since midnight in the given timezone.
function nowInZone(timeZone) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date())

  const get = (type) => parts.find((p) => p.type === type).value
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  return {
    day: weekdays.indexOf(get('weekday')),
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
  }
}

// Is the restaurant open right now? Returns true or false.
export function isOpenNow(hours, timeZone) {
  const { day, minutes } = nowInZone(timeZone)
  const today = hours.find((h) => h.day === day)
  if (!today || today.closed) return false
  return minutes >= toMinutes(today.open) && minutes < toMinutes(today.close)
}

// The weekday number (0-6) in the restaurant's timezone, to highlight today.
export function todayIndex(timeZone) {
  return nowInZone(timeZone).day
}