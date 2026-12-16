import { createContext, useContext, useState } from 'react'
import api from '../api/client'

const AuthContext = createContext(null)
const MOCK = import.meta.env.VITE_MOCK === 'true'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'))

  async function login(email, password) {
    if (MOCK) {
      // Mode démonstration : pas d'API, on simule un pharmacien connecté.
      const fake = { id: 1, nom: 'Alex Cédric', role: email.includes('admin') ? 'admin' : 'pharmacien' }
      localStorage.setItem('token', 'mock')
      localStorage.setItem('user', JSON.stringify(fake))
      setUser(fake)
      return
    }
    const { data } = await api.post('/login', { email, password })
    localStorage.setItem('token', data.token)
    localStorage.setItem('user', JSON.stringify(data.user))
    setUser(data.user)
  }

  function logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
