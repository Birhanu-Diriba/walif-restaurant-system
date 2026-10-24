// Formats a number as Ethiopian Birr, e.g. 450 -> "450 ETB".
// We store prices as plain numbers (450), and only format them for display.
export function formatCurrency(amount) {
  // Guard against bad data: if it's not a real number, show a safe fallback.
  const value = Number(amount)
  if (!Number.isFinite(value)) return '— ETB'

  // Intl.NumberFormat adds thousands separators: 1250 -> "1,250".
  // We allow up to 2 decimals (e.g. 99.50) but hide ".00" for whole numbers.
  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value)

  return `${formatted} ETB`
}