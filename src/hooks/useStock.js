import { getMovementsPath, LOW_STOCK_PATH } from '../services/stockService.js'
import { useFetch } from './useFetch.js'

/** Productos que hay que reponer. */
export function useLowStock() {
  const { data: products, ...state } = useFetch(LOW_STOCK_PATH)
  return { products, ...state }
}

/** Una página de movimientos de un producto, del más nuevo al más viejo. */
export function useStockMovements(productId, page) {
  const { data: movementPage, ...state } = useFetch(getMovementsPath(productId, page))
  return { movementPage, ...state }
}
