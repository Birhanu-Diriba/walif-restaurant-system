import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Shows the nested pages only if someone is logged in.
function ProtectedRoute() {
  const { token } = useAuth()
  if (!token) return <Navigate to="/admin/login" replace />
  return <Outlet />
}

export default ProtectedRoute