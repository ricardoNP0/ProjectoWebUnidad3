import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function AdminRoute({ children }) {
  const auth = useAuth()

  if (!auth?.isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (auth.rol !== 'Admin') {
    return <Navigate to="/" replace />
  }

  return children
}

