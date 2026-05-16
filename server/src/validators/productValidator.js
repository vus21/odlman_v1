import { CATEGORIES } from '../models/Product.js'

export const validateCreateProduct = (req) => {
  const errors = []
  const b = req.body || {}

  if (!b.name?.trim()) errors.push({ field: 'name', message: 'Name is required' })
  if (!b.category) errors.push({ field: 'category', message: 'Category is required' })
  else if (!CATEGORIES.includes(b.category)) {
    errors.push({ field: 'category', message: `Category must be one of: ${CATEGORIES.join(', ')}` })
  }
  if (b.price === undefined || b.price === null) {
    errors.push({ field: 'price', message: 'Price is required' })
  } else if (Number(b.price) < 0) {
    errors.push({ field: 'price', message: 'Price cannot be negative' })
  }
  if (!b.image?.trim()) errors.push({ field: 'image', message: 'Primary image is required' })
  if (!Array.isArray(b.sizes) || b.sizes.length === 0) {
    errors.push({ field: 'sizes', message: 'At least one size is required' })
  }
  if (!Array.isArray(b.colors) || b.colors.length === 0) {
    errors.push({ field: 'colors', message: 'At least one color is required' })
  }
  if (!b.description?.trim()) {
    errors.push({ field: 'description', message: 'Description is required' })
  }
  if (b.stock === undefined || b.stock === null) {
    errors.push({ field: 'stock', message: 'Stock is required' })
  } else if (Number(b.stock) < 0) {
    errors.push({ field: 'stock', message: 'Stock cannot be negative' })
  }

  return errors
}

export const validateUpdateProduct = (req) => {
  const errors = []
  const b = req.body || {}

  if (b.category && !CATEGORIES.includes(b.category)) {
    errors.push({ field: 'category', message: `Category must be one of: ${CATEGORIES.join(', ')}` })
  }
  if (b.price !== undefined && Number(b.price) < 0) {
    errors.push({ field: 'price', message: 'Price cannot be negative' })
  }
  if (b.stock !== undefined && Number(b.stock) < 0) {
    errors.push({ field: 'stock', message: 'Stock cannot be negative' })
  }
  if (b.sizes !== undefined && (!Array.isArray(b.sizes) || b.sizes.length === 0)) {
    errors.push({ field: 'sizes', message: 'At least one size is required' })
  }
  if (b.colors !== undefined && (!Array.isArray(b.colors) || b.colors.length === 0)) {
    errors.push({ field: 'colors', message: 'At least one color is required' })
  }

  return errors
}
