export const validateCreateOrder = (req) => {
  const errors = []
  const { shippingAddress } = req.body || {}
  const s = shippingAddress || {}

  if (!s.email?.trim()) errors.push({ field: 'shippingAddress.email', message: 'Email is required' })
  if (!s.firstName?.trim()) {
    errors.push({ field: 'shippingAddress.firstName', message: 'First name is required' })
  }
  if (!s.lastName?.trim()) {
    errors.push({ field: 'shippingAddress.lastName', message: 'Last name is required' })
  }
  if (!s.address?.trim()) {
    errors.push({ field: 'shippingAddress.address', message: 'Address is required' })
  }
  if (!s.city?.trim()) errors.push({ field: 'shippingAddress.city', message: 'City is required' })
  if (!s.zip?.trim()) errors.push({ field: 'shippingAddress.zip', message: 'ZIP is required' })

  return errors
}

export const validateUpdateOrderStatus = (req) => {
  const errors = []
  const valid = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']
  const { status } = req.body || {}

  if (!status) errors.push({ field: 'status', message: 'Status is required' })
  else if (!valid.includes(status)) {
    errors.push({ field: 'status', message: `Status must be one of: ${valid.join(', ')}` })
  }

  return errors
}
