import axios from 'axios'

// Client Axios unique : toutes les pages passent par lui pour parler à l'API Laravel.
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL })

// Ajoute automatiquement le jeton à chaque requête.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export default api
