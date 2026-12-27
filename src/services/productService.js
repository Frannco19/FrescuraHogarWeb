import { request } from './httpClient.js'

const PATH = '/api/product'

export const PAGE_SIZE = 20

export const getProductPath = (id) => `${PATH}/${encodeURIComponent(id)}`

export function getProductsPath({ search, categoryId, includeInactive, page }) {
  const params = new URLSearchParams({ page, pageSize: PAGE_SIZE, includeInactive })
  if (search) params.set('search', search)
  if (categoryId) params.set('categoryId', categoryId)
  return `${PATH}?${params}`
}

export const createProduct = (product) => request(PATH, { method: 'POST', body: product })

export const updateProduct = (id, product) => request(getProductPath(id), { method: 'PUT', body: product })

export const activateProduct = (id) => request(`${getProductPath(id)}/activate`, { method: 'PUT' })

export const deactivateProduct = (id) => request(getProductPath(id), { method: 'DELETE' })
