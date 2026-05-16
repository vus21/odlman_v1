export const sendSuccess = (res, { statusCode = 200, message, data, meta } = {}) => {
  const payload = { success: true }
  if (message) payload.message = message
  if (data !== undefined) payload.data = data
  if (meta) payload.meta = meta
  return res.status(statusCode).json(payload)
}

export const sendError = (res, { statusCode = 500, message, errors } = {}) => {
  const payload = { success: false, message: message || 'Something went wrong' }
  if (errors) payload.errors = errors
  return res.status(statusCode).json(payload)
}
