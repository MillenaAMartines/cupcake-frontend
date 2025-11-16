import api from './authService'

export const orderService = {
  createOrder: async (orderData) => {
    // Formatar dados no formato esperado pelo contrato
    const formattedData = {
      items: orderData.items.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
      })),
    }
    return api.post('/order', formattedData)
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

