export const validateAddCartItem = (req) => {
  const errors = []
  const { productId, size, color, quantity } = req.body || {}

  if (!productId) errors.push({ field: 'productId', message: 'Product ID is required' })
  if (!size?.trim()) errors.push({ field: 'size', message: 'Size is required' })
  if (!color?.trim()) errors.push({ field: 'color', message: 'Color is required' })
  if (quantity !== undefined && (Number(quantity) < 1 || !Number.isInteger(Number(quantity)))) {
    errors.push({ field: 'quantity', message: 'Quantity must be a positive integer' })
  }

  return errors
}

export const validateUpdateCartItem = (req) => {
  const errors = []
  const { quantity } = req.body || {}

  if (quantity === undefined || quantity === null) {
    errors.push({ field: 'quantity', message: 'Quantity is required' })
  } else if (Number(quantity) < 1 || !Number.isInteger(Number(quantity))) {
    errors.push({ field: 'quantity', message: 'Quantity must be a positive integer' })
  }

  return errors
}
