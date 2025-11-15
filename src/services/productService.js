import api from './authService'

export const productService = {
  getAllProducts: async () => {
    return api.get('/posts')
  },

  getProductById: async (id) => {
    return api.get(`/posts/${id}`)
  },
}

export const getAllProducts = () => productService.getAllProducts()
export const getProductById = (id) => productService.getProductById(id)

export default productService

