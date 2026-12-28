import { request } from './httpClient.js'

/** Todos los usuarios, también los inactivos. */
export const USERS_PATH = '/api/user'

export const createUser = (user) => request(USERS_PATH, { method: 'POST', body: user })

export const activateUser = (id) => request(`${USERS_PATH}/${id}/activate`, { method: 'PUT' })

export const deactivateUser = (id) => request(`${USERS_PATH}/${id}`, { method: 'DELETE' })
