import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.DEV ? '/api' : 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use(
  (config) => {
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (error.response?.status === 401) {
      console.error('Não autorizado')
    }
    return Promise.reject(error)
  }
)

export const authService = {
  login: async (email, senha) => {
    return api.post('/auth/login', {
      email,
      senha,
    })
  },

  logout: async () => {
  },

  register: async (userData) => {
    return api.post('/auth/register', userData)
  },
}

export const login = (email, senha) => authService.login(email, senha)

export const register = (userData) => authService.register(userData)

export default api

