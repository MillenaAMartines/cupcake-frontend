import api from './authService'

export const productService = {
  getAllProducts: async () => {
    return api.get('/products')
  },

  getProductById: async (id) => {
    return api.get(`/products/${id}/details`)
  },
}

export const getAllProducts = () => productService.getAllProducts()
export const getProductById = (id) => productService.getProductById(id)

export default productService

