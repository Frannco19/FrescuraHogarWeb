import { request } from './httpClient.js'

const PATH = '/api/supplier'

export const getSuppliersPath = (includeInactive) => `${PATH}?includeInactive=${includeInactive}`

export const createSupplier = (supplier) => request(PATH, { method: 'POST', body: supplier })

export const updateSupplier = (id, supplier) => request(`${PATH}/${id}`, { method: 'PUT', body: supplier })

export const activateSupplier = (id) => request(`${PATH}/${id}/activate`, { method: 'PUT' })

export const deactivateSupplier = (id) => request(`${PATH}/${id}`, { method: 'DELETE' })
