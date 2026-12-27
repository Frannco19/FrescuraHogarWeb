import { request } from './httpClient.js'

const PATH = '/api/category'

export const getCategoriesPath = (includeInactive) => `${PATH}?includeInactive=${includeInactive}`

export const createCategory = (category) => request(PATH, { method: 'POST', body: category })

export const updateCategory = (id, category) => request(`${PATH}/${id}`, { method: 'PUT', body: category })

export const activateCategory = (id) => request(`${PATH}/${id}/activate`, { method: 'PUT' })

export const deactivateCategory = (id) => request(`${PATH}/${id}`, { method: 'DELETE' })
