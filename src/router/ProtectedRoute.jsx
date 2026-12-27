import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import ForbiddenPage from '../pages/Forbidden/ForbiddenPage.jsx'

/** Pide una sesión y, si se indica role, también ese rol. El backend vuelve a controlar ambos. */
export default function ProtectedRoute({ role: requiredRole }) {
  const { user, role, endReason } = useAuth()
  const location = useLocation()

  if (!user) {
    // Después de ingresar se vuelve a esta página, salvo que la persona haya elegido salir.
    const from = endReason === 'logout' ? undefined : location
    return <Navigate to="/login" replace state={{ from }} />
  }

  if (requiredRole && role !== requiredRole) return <ForbiddenPage />

  return <Outlet />
}
