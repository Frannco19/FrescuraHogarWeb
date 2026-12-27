import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext.jsx'

export function useAuth() {
  const auth = useContext(AuthContext)
  if (!auth) throw new Error('useAuth se tiene que usar dentro de AuthProvider.')
  return auth
}
