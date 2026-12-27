import { API_BASE_URL } from '../config/env.js'
import { readSession } from './sessionStorage.js'

const CONNECTION_ERROR =
  'No se pudo conectar con el servidor. Revisá la conexión y que el backend esté encendido.'

const REDIRECT_ERROR =
  'El backend está redirigiendo los pedidos a HTTPS. Levantalo con el perfil http y volvé a intentar.'

const MESSAGES_BY_STATUS = {
  400: 'Revisá los datos ingresados.',
  401: 'Tu sesión no es válida. Ingresá de nuevo.',
  403: 'No tenés permiso para hacer esto.',
  404: 'No se encontró lo que buscabas.',
}

/** Error listo para mostrar: message ya está en español. data es la respuesta original del backend. */
export class ApiError extends Error {
  constructor(message, { status = 0, fieldErrors = {}, data = null } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.fieldErrors = fieldErrors
    this.data = data
  }
}

let onUnauthorized = () => {}

/** Define qué hacer cuando el backend rechaza el token. */
export function setUnauthorizedHandler(handler) {
  onUnauthorized = handler
}

/** body es un objeto, que se envía como JSON, o un FormData con archivos. */
export async function request(path, { method = 'GET', body, signal } = {}) {
  const token = readSession()?.token
  const headers = {}
  if (token) headers.Authorization = `Bearer ${token}`
  // El tipo de un FormData lo pone el navegador, porque incluye el separador de los archivos.
  const isJson = body !== undefined && !(body instanceof FormData)
  if (isJson) headers['Content-Type'] = 'application/json'

  let response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      signal,
      // Al seguir una redirección a otro puerto, el navegador quita el token y el backend
      // responde 401, como si la sesión no sirviera. Es mejor avisar la causa.
      redirect: 'manual',
      body: isJson ? JSON.stringify(body) : body,
    })
  } catch {
    throw new ApiError(CONNECTION_ERROR)
  }

  if (response.type === 'opaqueredirect') throw new ApiError(REDIRECT_ERROR)

  const data = await readJson(response)
  if (response.ok) return data

  // Sin token, un 401 es un login incorrecto y no una sesión vencida.
  if (response.status === 401 && token) onUnauthorized()
  throw createError(response.status, data)
}

async function readJson(response) {
  try {
    return await response.json()
  } catch {
    return null // Respuesta vacía (204) o que no es JSON.
  }
}

function createError(status, problem) {
  // Si el backend está apagado, Vite responde un 500 sin JSON.
  if (status >= 500 && !problem) return new ApiError(CONNECTION_ERROR, { status })

  // El backend escribe detail en español. El title automático de ASP.NET viene en inglés.
  const message = problem?.detail ?? MESSAGES_BY_STATUS[status] ?? 'Ocurrió un error inesperado. Intentá de nuevo.'
  return new ApiError(message, { status, fieldErrors: readFieldErrors(problem?.errors), data: problem })
}

/** Pasa { Email: ['mensaje'] } a { email: 'mensaje' }, como los campos de los formularios. */
function readFieldErrors(errors = {}) {
  // En una importación, errors es la cantidad de filas con errores.
  if (typeof errors !== 'object') return {}
  return Object.fromEntries(
    Object.entries(errors).map(([field, messages]) => [
      field.charAt(0).toLowerCase() + field.slice(1),
      messages[0],
    ]),
  )
}
