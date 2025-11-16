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
    // Adicionar token de autorização se disponível
    const token = localStorage.getItem('auth_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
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
    const response = await api.post('/auth/login', {
      email,
      senha,
    })
    // Salvar token no localStorage
    if (response.data?.token) {
      localStorage.setItem('auth_token', response.data.token)
    }
    return response
  },

  logout: async () => {
    localStorage.removeItem('auth_token')
  },

  register: async (userData) => {
    const response = await api.post('/auth/register', userData)
    // Salvar token no localStorage
    if (response.data?.token) {
      localStorage.setItem('auth_token', response.data.token)
    }
    return response
  },
}

export const login = (email, senha) => authService.login(email, senha)

export const register = (userData) => authService.register(userData)

export default api

