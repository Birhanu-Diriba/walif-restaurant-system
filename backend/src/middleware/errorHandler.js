// Catches any error passed with next(error) and sends a safe response.
export function notFound(req, res) {
  res.status(404).json({ message: 'Route not found' })
}

export function errorHandler(err, req, res, next) {
  console.error(err) // full details stay in the server log only
  res.status(500).json({ message: 'Something went wrong on the server' })
}