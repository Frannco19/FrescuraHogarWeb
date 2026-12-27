import { request } from './httpClient.js'

/**
 * Importa la lista de precios de un proveedor. Con confirm en false solo devuelve qué cambiaría.
 * Con confirm en true aplica todo, o nada si alguna fila tiene un error: lo indica applied.
 */
export async function importPrices({ supplierId, file, confirm }) {
  const body = new FormData()
  body.append('file', file)

  try {
    return await request(`/api/import/prices?supplierId=${supplierId}&confirm=${confirm}`, { method: 'POST', body })
  } catch (error) {
    // 422: había filas con errores. La respuesta trae el mismo detalle que la vista previa.
    if (error.status === 422 && error.data?.rows) return error.data
    throw error
  }
}
