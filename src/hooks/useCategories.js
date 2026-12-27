import { getCategoriesPath } from '../services/categoryService.js'
import { useFetch } from './useFetch.js'

export function useCategories({ includeInactive = false } = {}) {
  const { data: categories, ...state } = useFetch(getCategoriesPath(includeInactive))
  return { categories, ...state }
}
