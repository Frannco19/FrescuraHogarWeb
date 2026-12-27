const STORAGE_KEY = 'frescura-hogar.session'

/** La sesión es la respuesta del login: { token, expiresAt, user }. */
export function readSession() {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY))
  } catch {
    // Si el dato guardado está dañado, se pide un nuevo ingreso.
    return null
  }
}

export function saveSession(session) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session))
}

export function clearSession() {
  sessionStorage.removeItem(STORAGE_KEY)
}

export function isExpired(session) {
  // Se niega la comparación para que una fecha inválida también cuente como vencida.
  return !(new Date(session.expiresAt).getTime() > Date.now())
}
