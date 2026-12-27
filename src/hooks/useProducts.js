import { getProductPath, getProductsPath } from '../services/productService.js'
import { useFetch } from './useFetch.js'

/** Una página del listado: productPage tiene items, total, page y totalPages. */
export function useProducts(filters) {
  const { data: productPage, ...state } = useFetch(getProductsPath(filters))
  return { productPage, ...state }
}

export function useProduct(id) {
  const { data: product, ...state } = useFetch(getProductPath(id))
  return { product, ...state }
}
