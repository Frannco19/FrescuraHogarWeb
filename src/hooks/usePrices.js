import { EXCHANGE_RATE_PATH, getPricesPath } from '../services/priceService.js'
import { useFetch } from './useFetch.js'

/** Precio de venta de un producto y costo de cada proveedor, del más barato al más caro. */
export function useProductPrices(productId) {
  const { data: prices, ...state } = useFetch(getPricesPath(productId))
  return { prices, ...state }
}

export function useExchangeRate() {
  const { data: exchangeRate, ...state } = useFetch(EXCHANGE_RATE_PATH)
  return { exchangeRate, ...state }
}
