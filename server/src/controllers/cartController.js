import Cart from '../models/Cart.js'
import Product from '../models/Product.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { AppError } from '../utils/AppError.js'
import { sendSuccess } from '../utils/apiResponse.js'

const formatCartItem = (item) => {
  const product = item.product
  const productJson = product.toClientJSON ? product.toClientJSON() : product

  return {
    id: item._id.toString(),
    key: `${product._id}-${item.size}-${item.color}`,
    product: productJson,
    size: item.size,
    color: item.color,
    quantity: item.quantity,
    lineTotal: productJson.price * item.quantity,
  }
}

const getOrCreateCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId }).populate('items.product')
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] })
    cart = await cart.populate('items.product')
  }
  return cart
}

const computeCartTotals = (items) => {
  const formatted = items.map(formatCartItem)
  const itemCount = formatted.reduce((sum, i) => sum + i.quantity, 0)
  const subtotal = formatted.reduce((sum, i) => sum + i.lineTotal, 0)
  return { items: formatted, itemCount, subtotal }
}

export const getCart = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id)
  const totals = computeCartTotals(cart.items)

  sendSuccess(res, { data: totals })
})

export const addCartItem = asyncHandler(async (req, res) => {
  const { productId, size, color, quantity = 1 } = req.body

  const product = await Product.findOne({ _id: productId, isActive: true })
  if (!product) {
    throw new AppError('Product not found', 404)
  }

  if (!product.sizes.includes(size)) {
    throw new AppError('Selected size is not available', 400)
  }
  if (!product.colors.includes(color)) {
    throw new AppError('Selected color is not available', 400)
  }
  if (product.stock < quantity) {
    throw new AppError('Insufficient stock', 400)
  }

  const cart = await getOrCreateCart(req.user._id)
  const existingIndex = cart.items.findIndex(
    (item) =>
      item.product._id.toString() === productId &&
      item.size === size &&
      item.color === color,
  )

  if (existingIndex >= 0) {
    const newQty = cart.items[existingIndex].quantity + quantity
    if (product.stock < newQty) {
      throw new AppError('Insufficient stock', 400)
    }
    cart.items[existingIndex].quantity = newQty
  } else {
    cart.items.push({ product: productId, size, color, quantity })
  }

  await cart.save()
  const populated = await cart.populate('items.product')
  const totals = computeCartTotals(populated.items)

  sendSuccess(res, {
    statusCode: 201,
    message: 'Item added to cart',
    data: totals,
  })
})

export const updateCartItem = asyncHandler(async (req, res) => {
  const { quantity } = req.body
  const cart = await getOrCreateCart(req.user._id)

  const item = cart.items.id(req.params.itemId)
  if (!item) {
    throw new AppError('Cart item not found', 404)
  }

  const product = await Product.findById(item.product)
  if (!product || product.stock < quantity) {
    throw new AppError('Insufficient stock', 400)
  }

  item.quantity = quantity
  await cart.save()

  const populated = await cart.populate('items.product')
  const totals = computeCartTotals(populated.items)

  sendSuccess(res, {
    message: 'Cart updated',
    data: totals,
  })
})

export const removeCartItem = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id)

  const item = cart.items.id(req.params.itemId)
  if (!item) {
    throw new AppError('Cart item not found', 404)
  }

  item.deleteOne()
  await cart.save()

  const populated = await cart.populate('items.product')
  const totals = computeCartTotals(populated.items)

  sendSuccess(res, {
    message: 'Item removed from cart',
    data: totals,
  })
})

export const clearCart = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id)
  cart.items = []
  await cart.save()

  sendSuccess(res, {
    message: 'Cart cleared',
    data: { items: [], itemCount: 0, subtotal: 0 },
  })
})
