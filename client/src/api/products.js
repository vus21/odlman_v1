import api from './axiosClient.js'
import { priceRanges } from '../constants/filters.js'

export function buildProductParams(filters = {}, searchQuery = '') {
  const params = { limit: 100 }

  if (searchQuery) params.q = searchQuery
  if (filters.category && filters.category !== 'all') params.category = filters.category
  if (filters.sort) params.sort = filters.sort
  if (filters.sizes?.length) params.sizes = filters.sizes.join(',')

  const range = priceRanges.find((r) => r.id === filters.priceRange)
  if (range && filters.priceRange && filters.priceRange !== 'all') {
    if (range.min > 0) params.minPrice = range.min
    if (Number.isFinite(range.max)) params.maxPrice = range.max
  }

  return params
}

export async function fetchProducts(params = {}) {
  const { data } = await api.get('/products', { params })
  return { products: data.data.products, meta: data.meta }
}

export async function fetchProduct(id) {
  const { data } = await api.get(`/products/${id}`)
  return data.data.product
}

export async function fetchFeaturedProducts(limit = 4) {
  const { data } = await api.get('/products', {
    params: { featured: 'true', limit },
  })
  return data.data.products
}
