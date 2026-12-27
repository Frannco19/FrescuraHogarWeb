import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'

/** Con la sesión iniciada no tiene sentido ver el login: vuelve a la página pedida o al inicio. */
export default function GuestRoute() {
  const { user } = useAuth()
  const location = useLocation()

  return user ? <Navigate to={location.state?.from ?? '/'} replace /> : <Outlet />
}
