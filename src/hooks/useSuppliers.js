import { getSuppliersPath } from '../services/supplierService.js'
import { useFetch } from './useFetch.js'

export function useSuppliers({ includeInactive = false } = {}) {
  const { data: suppliers, ...state } = useFetch(getSuppliersPath(includeInactive))
  return { suppliers, ...state }
}
