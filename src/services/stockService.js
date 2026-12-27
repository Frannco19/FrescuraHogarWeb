import { request } from './httpClient.js'

const PATH = '/api/stock'

export const MOVEMENTS_PAGE_SIZE = 20

/** Productos activos que llegaron a su stock mínimo. */
export const LOW_STOCK_PATH = `${PATH}/low`

const getProductStockPath = (productId) => `${PATH}/product/${encodeURIComponent(productId)}`

export const getMovementsPath = (productId, page) =>
  `${getProductStockPath(productId)}/movements?page=${page}&pageSize=${MOVEMENTS_PAGE_SIZE}`

// Todas devuelven cómo quedó el stock: currentStock y hasLowStock.

export const registerEntry = (productId, entry) =>
  request(`${getProductStockPath(productId)}/entry`, { method: 'POST', body: entry })

export const registerExit = (productId, exit) =>
  request(`${getProductStockPath(productId)}/exit`, { method: 'POST', body: exit })

export const registerAdjustment = (productId, adjustment) =>
  request(`${getProductStockPath(productId)}/adjustment`, { method: 'POST', body: adjustment })
