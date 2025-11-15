import api from './authService'

export const orderService = {
  createOrder: async (orderData) => {
    return api.post('/orders', orderData)
  },

  getOrders: async () => {
    return api.get('/orders')
  },

  getOrderById: async (id) => {
    return api.get(`/orders/${id}`)
  },
}

export const createOrder = (orderData) => orderService.createOrder(orderData)
export const getOrders = () => orderService.getOrders()
export const getOrderById = (id) => orderService.getOrderById(id)

export default orderService

