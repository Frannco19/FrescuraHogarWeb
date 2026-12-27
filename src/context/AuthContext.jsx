import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import { ROLES } from '../config/roles.js'
import * as authService from '../services/authService.js'
import { setUnauthorizedHandler } from '../services/httpClient.js'
import { clearSession, isExpired, readSession, saveSession } from '../services/sessionStorage.js'

export const AuthContext = createContext(null)

/** Recupera la sesión guardada al recargar la página. */
function getInitialState() {
  const session = readSession()
  if (!session) return { session: null, endReason: null }

  if (isExpired(session)) {
    clearSession()
    return { session: null, endReason: 'expired' }
  }
  return { session, endReason: null }
}

export function AuthProvider({ children }) {
  // endReason explica por qué no hay sesión: 'logout', 'expired' (pasó la hora),
  // 'rejected' (el backend no aceptó el token) o null si nunca hubo.
  const [{ session, endReason }, setState] = useState(getInitialState)

  const login = useCallback(async (email, password) => {
    const newSession = await authService.login(email, password)
    saveSession(newSession)
    setState({ session: newSession, endReason: null })
  }, [])

  const endSession = useCallback((reason) => {
    clearSession()
    setState({ session: null, endReason: reason })
  }, [])

  const logout = useCallback(() => endSession('logout'), [endSession])

  // El backend rechazó el token.
  useEffect(() => {
    setUnauthorizedHandler(() => endSession('rejected'))
    return () => setUnauthorizedHandler(() => {})
  }, [endSession])

  // El token dura 1 hora y no se renueva: al vencer, se cierra la sesión.
  useEffect(() => {
    if (!session) return undefined

    const remaining = new Date(session.expiresAt).getTime() - Date.now()
    const timer = setTimeout(() => endSession('expired'), remaining)
    return () => clearTimeout(timer)
  }, [session, endSession])

  const value = useMemo(
    () => ({
      user: session?.user ?? null,
      role: session?.user.role ?? null,
      isAdmin: session?.user.role === ROLES.admin,
      endReason,
      login,
      logout,
    }),
    [session, endReason, login, logout],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
