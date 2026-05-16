import api from './axiosClient.js'

export function mapCartItems(apiItems = []) {
  return apiItems.map((item) => ({
    key: item.key,
    cartItemId: item.id,
    product: item.product,
    size: item.size,
    color: item.color,
    quantity: item.quantity,
  }))
}

export async function fetchCart() {
  const { data } = await api.get('/cart')
  return {
    items: mapCartItems(data.data.items),
    itemCount: data.data.itemCount,
    subtotal: data.data.subtotal,
  }
}

export async function addCartItem({ productId, size, color, quantity = 1 }) {
  const { data } = await api.post('/cart/items', { productId, size, color, quantity })
  return {
    items: mapCartItems(data.data.items),
    itemCount: data.data.itemCount,
    subtotal: data.data.subtotal,
  }
}

export async function updateCartItem(cartItemId, quantity) {
  const { data } = await api.put(`/cart/items/${cartItemId}`, { quantity })
  return {
    items: mapCartItems(data.data.items),
    itemCount: data.data.itemCount,
    subtotal: data.data.subtotal,
  }
}

export async function removeCartItem(cartItemId) {
  const { data } = await api.delete(`/cart/items/${cartItemId}`)
  return {
    items: mapCartItems(data.data.items),
    itemCount: data.data.itemCount,
    subtotal: data.data.subtotal,
  }
}

export async function clearCartApi() {
  const { data } = await api.delete('/cart')
  return {
    items: mapCartItems(data.data.items),
    itemCount: data.data.itemCount ?? 0,
    subtotal: data.data.subtotal ?? 0,
  }
}
