import api from './authService'

export const cartService = {
  getCart: async () => {
    return api.get('/cart')
  },

  addToCart: async (productId, quantity) => {
    return api.post('/cart', {
      productId,
      quantity,
    })
  },

  updateCartItem: async (itemId, quantity) => {
    return api.put(`/cart/${itemId}`, {
      quantity,
    })
  },

  removeFromCart: async (itemId) => {
    return api.delete(`/cart/${itemId}`)
  },

  clearCart: async () => {
    return api.delete('/cart')
  },
}

export const getCart = () => cartService.getCart()
export const addToCart = (productId, quantity) => cartService.addToCart(productId, quantity)
export const updateCartItem = (itemId, quantity) => cartService.updateCartItem(itemId, quantity)
export const removeFromCart = (itemId) => cartService.removeFromCart(itemId)
export const clearCart = () => cartService.clearCart()

export default cartService

