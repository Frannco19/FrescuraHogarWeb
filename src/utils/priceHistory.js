import { PRICE_TYPES } from '../config/pricing.js'
import { toDateInputValue } from './format.js'

export const ALL_CHANGES = 'all'
const SUPPLIER_PREFIX = 'supplier:'

/** Valor del filtro para ver solo los costos de un proveedor. */
export const getSupplierFilter = (supplierName) => SUPPLIER_PREFIX + supplierName

/** Proveedores que aparecen en el historial, aunque hoy ya no vendan el producto. */
export function getSupplierNames(history) {
  const names = history.map(({ supplierName }) => supplierName).filter(Boolean)
  return [...new Set(names)].sort((a, b) => a.localeCompare(b, 'es'))
}

/** change: ALL_CHANGES, un tipo de precio o un proveedor. from y to: 'AAAA-MM-DD' o vacío, ambos inclusive. */
export function filterHistory(history, { change, from, to }) {
  return history.filter((item) => {
    const day = toDateInputValue(item.date)
    return matchesChange(item, change) && (!from || day >= from) && (!to || day <= to)
  })
}

function matchesChange({ priceType, supplierName }, change) {
  if (change === ALL_CHANGES) return true
  if (change.startsWith(SUPPLIER_PREFIX)) return supplierName === change.slice(SUPPLIER_PREFIX.length)
  return priceType === change
}

/** El primer registro no tiene un precio anterior: el backend lo envía en 0. */
export const isFirstPrice = ({ previousPrice }) => previousPrice === 0

/** Variación en porcentaje, o null si no se puede comparar con el precio anterior. */
export function getVariation(item) {
  const { previousPrice, previousCurrency, newPrice, currency } = item
  if (isFirstPrice(item) || previousCurrency !== currency) return null
  return (newPrice / previousPrice - 1) * 100
}

export const isSale = ({ priceType }) => priceType === PRICE_TYPES.sale
