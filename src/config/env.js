// Único lugar que lee las variables de entorno.
// Vacía significa "mismo origen": Vite reenvía los pedidos a /api al backend.
export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/+$/, '')
