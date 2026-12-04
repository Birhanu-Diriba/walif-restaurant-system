
export function notFound(req, res) {
  return res.status(404).json({
    message: 'Route not found'
  })
}

export function errorHandler(err, req, res, next) {
  // Pass errors onward if the response has already started.
  if (res.headersSent) {
    return next(err)
  }

  // Mongoose validation errors.
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(
      (error) => error.message
    )

    return res.status(400).json({
      message: messages.join(', ')
    })
  }

  // Log full details on the server, not in the public response.
  console.error('API Error:', err)

  return res.status(500).json({
    message: 'Something went wrong on the server'
  })
}
