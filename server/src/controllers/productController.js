import Product from '../models/Product.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { AppError } from '../utils/AppError.js'
import { sendSuccess } from '../utils/apiResponse.js'

const buildProductQuery = (query) => {
  const filter = { isActive: true }

  if (query.category && query.category !== 'all') {
    filter.category = query.category
  }

  if (query.featured === 'true') filter.featured = true
  if (query.new === 'true') filter.new = true

  if (query.minPrice || query.maxPrice) {
    filter.price = {}
    if (query.minPrice) filter.price.$gte = Number(query.minPrice)
    if (query.maxPrice) filter.price.$lt = Number(query.maxPrice)
  }

  if (query.sizes) {
    const sizes = Array.isArray(query.sizes) ? query.sizes : query.sizes.split(',')
    filter.sizes = { $in: sizes }
  }

  if (query.q) {
    const q = query.q.trim()
    filter.$or = [
      { name: { $regex: q, $options: 'i' } },
      { category: { $regex: q, $options: 'i' } },
      { description: { $regex: q, $options: 'i' } },
    ]
  }

  return filter
}

const getSortOption = (sort) => {
  switch (sort) {
    case 'price-asc':
      return { price: 1 }
    case 'price-desc':
      return { price: -1 }
    case 'new':
      return { new: -1, createdAt: -1 }
    case 'name':
      return { name: 1 }
    default:
      return { featured: -1, createdAt: -1 }
  }
}

export const getProducts = asyncHandler(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1)
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 20))
  const skip = (page - 1) * limit

  const filter = buildProductQuery(req.query)
  const sort = getSortOption(req.query.sort)

  const [products, total] = await Promise.all([
    Product.find(filter).sort(sort).skip(skip).limit(limit),
    Product.countDocuments(filter),
  ])

  sendSuccess(res, {
    data: {
      products: products.map((p) => p.toClientJSON()),
    },
    meta: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  })
})

export const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id)

  if (!product || !product.isActive) {
    throw new AppError('Product not found', 404)
  }

  sendSuccess(res, { data: { product: product.toClientJSON() } })
})

export const createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create(req.body)

  sendSuccess(res, {
    statusCode: 201,
    message: 'Product created',
    data: { product: product.toClientJSON() },
  })
})

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  })

  if (!product) {
    throw new AppError('Product not found', 404)
  }

  sendSuccess(res, {
    message: 'Product updated',
    data: { product: product.toClientJSON() },
  })
})

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    { isActive: false },
    { new: true },
  )

  if (!product) {
    throw new AppError('Product not found', 404)
  }

  sendSuccess(res, { message: 'Product removed' })
})

export const getLowStockProducts = asyncHandler(async (req, res) => {
  const threshold = parseInt(req.query.threshold, 10) || 20

  const products = await Product.find({
    isActive: true,
    stock: { $lt: threshold },
  })
    .sort({ stock: 1 })
    .limit(50)

  sendSuccess(res, {
    data: {
      products: products.map((p) => p.toClientJSON()),
      threshold,
    },
  })
})
