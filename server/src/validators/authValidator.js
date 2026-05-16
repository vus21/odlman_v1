const emailRegex = /^\S+@\S+\.\S+$/

export const validateRegister = (req) => {
  const errors = []
  const { name, email, password } = req.body || {}

  if (!name?.trim()) errors.push({ field: 'name', message: 'Name is required' })
  if (!email?.trim()) errors.push({ field: 'email', message: 'Email is required' })
  else if (!emailRegex.test(email)) {
    errors.push({ field: 'email', message: 'Invalid email format' })
  }
  if (!password) errors.push({ field: 'password', message: 'Password is required' })
  else if (password.length < 6) {
    errors.push({ field: 'password', message: 'Password must be at least 6 characters' })
  }

  return errors
}

export const validateLogin = (req) => {
  const errors = []
  const { email, password } = req.body || {}

  if (!email?.trim()) errors.push({ field: 'email', message: 'Email is required' })
  if (!password) errors.push({ field: 'password', message: 'Password is required' })

  return errors
}

export const validateUpdateProfile = (req) => {
  const errors = []
  const { name, phone } = req.body || {}

  if (name !== undefined && !name?.trim()) {
    errors.push({ field: 'name', message: 'Name cannot be empty' })
  }
  if (phone !== undefined && typeof phone !== 'string') {
    errors.push({ field: 'phone', message: 'Phone must be a string' })
  }

  return errors
}
