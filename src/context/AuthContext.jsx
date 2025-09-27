import { createContext, useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const AuthContext = createContext()

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null) // ✅ ahora useState está definido
  const navigate = useNavigate()

  const login = (username, password) => {
    if (username === 'admin' && password === 'password') {
      setUser({ username: 'admin' }) // actualiza el estado
      navigate('/buscador-usuarios') // redirige al Dashboard
      return true
    } else {
      return false
    }
  }

  const logout = () => {
    setUser(null)
    navigate('/login') // redirige al login
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// Hook personalizado para usar el contexto
export function useAuth() {
  return useContext(AuthContext)
}
