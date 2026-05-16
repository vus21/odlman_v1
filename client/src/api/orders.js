import api from './axiosClient.js'

export async function createOrder(shippingAddress) {
  const { data } = await api.post('/orders', { shippingAddress })
  return data.data.order
}

export async function fetchMyOrders(params = {}) {
  const { data } = await api.get('/orders/my', { params })
  return data.data.orders
}
