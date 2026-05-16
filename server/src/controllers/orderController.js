import Order from '../models/Order.js'
import Cart from '../models/Cart.js'
import Product from '../models/Product.js'
import User from '../models/User.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { AppError } from '../utils/AppError.js'
import { sendSuccess } from '../utils/apiResponse.js'

const generateOrderNumber = () => {
  const ts = Date.now().toString(36).toUpperCase()
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase()
  return `OM-${ts}-${rand}`
}

const calcOrderTotals = (subtotal) => {
  const shipping = subtotal > 200 ? 0 : 12
  const tax = Math.round(subtotal * 0.08 * 100) / 100
  const total = Math.round((subtotal + shipping + tax) * 100) / 100
  return { shipping, tax, total }
}

const formatOrder = (order) => ({
  id: order._id.toString(),
  orderNumber: order.orderNumber,
  items: order.items,
  shippingAddress: order.shippingAddress,
  subtotal: order.subtotal,
  shipping: order.shipping,
  tax: order.tax,
  total: order.total,
  status: order.status,
  paymentStatus: order.paymentStatus,
  createdAt: order.createdAt,
  updatedAt: order.updatedAt,
})

export const createOrder = asyncHandler(async (req, res) => {
  const { shippingAddress } = req.body

  const cart = await Cart.findOne({ user: req.user._id }).populate('items.product')
  if (!cart || cart.items.length === 0) {
    throw new AppError('Cart is empty', 400)
  }

  const orderItems = []
  let subtotal = 0

  for (const item of cart.items) {
    const product = item.product
    if (!product || !product.isActive) {
      throw new AppError(`Product unavailable: ${item.product}`, 400)
    }
    if (product.stock < item.quantity) {
      throw new AppError(`Insufficient stock for ${product.name}`, 400)
    }

    const lineTotal = product.price * item.quantity
    subtotal += lineTotal

    orderItems.push({
      product: product._id,
      name: product.name,
      image: product.image,
      size: item.size,
      color: item.color,
      quantity: item.quantity,
      price: product.price,
    })

    product.stock -= item.quantity
    await product.save()
  }

  const { shipping, tax, total } = calcOrderTotals(subtotal)

  const order = await Order.create({
    user: req.user._id,
    orderNumber: generateOrderNumber(),
    items: orderItems,
    shippingAddress,
    subtotal,
    shipping,
    tax,
    total,
    paymentStatus: 'paid',
  })

  cart.items = []
  await cart.save()

  sendSuccess(res, {
    statusCode: 201,
    message: 'Order placed successfully',
    data: { order: formatOrder(order) },
  })
})

export const getMyOrders = asyncHandler(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1)
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 10))
  const skip = (page - 1) * limit

  const [orders, total] = await Promise.all([
    Order.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Order.countDocuments({ user: req.user._id }),
  ])

  sendSuccess(res, {
    data: { orders: orders.map(formatOrder) },
    meta: { page, limit, total, pages: Math.ceil(total / limit) },
  })
})

export const getOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id)

  if (!order) {
    throw new AppError('Order not found', 404)
  }

  if (
    order.user.toString() !== req.user._id.toString() &&
    req.user.role !== 'admin'
  ) {
    throw new AppError('Not authorized to view this order', 403)
  }

  sendSuccess(res, { data: { order: formatOrder(order) } })
})

export const getAllOrders = asyncHandler(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1)
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 20))
  const skip = (page - 1) * limit

  const filter = {}
  if (req.query.status) filter.status = req.query.status

  const [orders, total] = await Promise.all([
    Order.find(filter)
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Order.countDocuments(filter),
  ])

  sendSuccess(res, {
    data: {
      orders: orders.map((o) => ({
        ...formatOrder(o),
        user: o.user
          ? { id: o.user._id.toString(), name: o.user.name, email: o.user.email }
          : undefined,
      })),
    },
    meta: { page, limit, total, pages: Math.ceil(total / limit) },
  })
})

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true, runValidators: true },
  )

  if (!order) {
    throw new AppError('Order not found', 404)
  }

  sendSuccess(res, {
    message: 'Order status updated',
    data: { order: formatOrder(order) },
  })
})

export const getAdminStats = asyncHandler(async (req, res) => {
  const [orderStats, customerCount, productCount, lowStockCount] =
    await Promise.all([
      Order.aggregate([
        {
          $group: {
            _id: null,
            revenue: { $sum: '$total' },
            orderCount: { $sum: 1 },
          },
        },
      ]),
      User.countDocuments({ role: 'user' }),
      Product.countDocuments({ isActive: true }),
      Product.countDocuments({ isActive: true, stock: { $lt: 20 } }),
    ])

  const revenue = orderStats[0]?.revenue || 0
  const orders = orderStats[0]?.orderCount || 0

  sendSuccess(res, {
    data: {
      revenue,
      orders,
      customers: customerCount,
      products: productCount,
      lowStock: lowStockCount,
    },
  })
})
