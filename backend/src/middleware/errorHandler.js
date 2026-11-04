export function notFound(req, res) {
  res.status(404).json({ message: 'Route not found' })
}

export function errorHandler(err, req, res, next) {
  // Schema validation problems (empty name, negative price...) are the client's fault: 400.
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message)
    return res.status(400).json({ message: messages.join(', ') })
  }

  console.error(err) // full details stay in the server log only
  res.status(500).json({ message: 'Something went wrong on the server' })
}