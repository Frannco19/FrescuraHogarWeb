import { request } from './httpClient.js'

export function login(email, password) {
  return request('/api/authentication/login', { method: 'POST', body: { email, password } })
}
