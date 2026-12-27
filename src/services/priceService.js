import { request } from './httpClient.js'

export const EXCHANGE_RATE_PATH = '/api/exchange-rate'

export const getPricesPath = (productId) => `/api/price/product/${encodeURIComponent(productId)}`

export const getPriceHistoryPath = (productId) => `${getPricesPath(productId)}/history`

const getSupplierCostPath = (productId, supplierId) => `${getPricesPath(productId)}/supplier/${supplierId}`

// Todas devuelven los precios del producto ya actualizados.

export const setSalePrice = (productId, salePrice) =>
  request(`${getPricesPath(productId)}/sale`, { method: 'PUT', body: salePrice })

export const setSupplierCost = (productId, supplierId, cost) =>
  request(getSupplierCostPath(productId, supplierId), { method: 'PUT', body: cost })

export const setPreferredSupplier = (productId, supplierId) =>
  request(`${getSupplierCostPath(productId, supplierId)}/preferred`, { method: 'PUT' })

export const removeSupplierCost = (productId, supplierId) =>
  request(getSupplierCostPath(productId, supplierId), { method: 'DELETE' })

/** Aplica la cotización de hoy a los precios calculados sobre un costo en dólares. */
export const recalculateDollarPrices = () => request('/api/price/recalculate', { method: 'POST' })
