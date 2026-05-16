import { AppError } from '../utils/AppError.js'
import { sendError } from '../utils/apiResponse.js'

const handleCastError = (err) =>
  new AppError(`Invalid ${err.path}: ${err.value}`, 400)

const handleDuplicateKey = (err) => {
  const field = Object.keys(err.keyValue || {})[0] || 'field'
  return new AppError(`${field} already exists`, 409)
}

const handleValidationError = (err) => {
  const messages = Object.values(err.errors).map((e) => e.message)
  return new AppError(messages.join('. '), 400)
}

const handleJWTError = () => new AppError('Invalid token. Please log in again.', 401)

const handleJWTExpired = () =>
  new AppError('Token expired. Please log in again.', 401)

export const notFound = (req, res, next) => {
  next(new AppError(`Route not found: ${req.originalUrl}`, 404))
}

export const errorHandler = (err, req, res, _next) => {
  let error = err

  if (!(error instanceof AppError)) {
    if (error.name === 'CastError') error = handleCastError(error)
    else if (error.code === 11000) error = handleDuplicateKey(error)
    else if (error.name === 'ValidationError') error = handleValidationError(error)
    else if (error.name === 'JsonWebTokenError') error = handleJWTError()
    else if (error.name === 'TokenExpiredError') error = handleJWTExpired()
    else {
      error = new AppError(
        process.env.NODE_ENV === 'production'
          ? 'Internal server error'
          : err.message,
        err.statusCode || 500,
      )
    }
  }

  if (process.env.NODE_ENV !== 'production') {
    console.error(err)
  }

  return sendError(res, {
    statusCode: error.statusCode || 500,
    message: error.message,
    ...(error.errors && { errors: error.errors }),
  })
}
