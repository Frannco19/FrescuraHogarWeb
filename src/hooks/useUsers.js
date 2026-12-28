import { USERS_PATH } from '../services/userService.js'
import { useFetch } from './useFetch.js'

export function useUsers() {
  const { data: users, ...state } = useFetch(USERS_PATH)
  return { users, ...state }
}
