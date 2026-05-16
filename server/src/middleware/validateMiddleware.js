import { AppError } from '../utils/AppError.js'

export const validate = (validator) => (req, res, next) => {
  const errors = validator(req)
  if (errors?.length) {
    const err = new AppError('Validation failed', 400)
    err.errors = errors
    throw err
  }
  next()
}
