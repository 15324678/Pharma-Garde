import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Bloque l'accès si l'utilisateur n'est pas connecté ou n'a pas le bon rôle.
export default function ProtectedRoute({ children, roles }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />
  return children
}
