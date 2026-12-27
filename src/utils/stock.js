import { MAX_QUANTITY, STOCK_ACTIONS } from '../config/stock.js'
import { getDecimalError, parseDecimal } from './decimal.js'

const DECIMALS = 3

/** En un ajuste se ingresa el stock contado, que puede ser 0. */
export const getQuantityError = (text, { isAdjustment }) =>
  getDecimalError(text, { min: isAdjustment ? 0 : 0.001, max: MAX_QUANTITY, decimals: DECIMALS })

/** Stock que quedaría con la cantidad escrita, o null si todavía no es válida. */
export function getStockAfter(action, currentStock, text) {
  const isAdjustment = action === STOCK_ACTIONS.adjustment
  if (getQuantityError(text, { isAdjustment })) return null

  const quantity = parseDecimal(text)
  if (isAdjustment) return quantity
  const result = action === STOCK_ACTIONS.entry ? currentStock + quantity : currentStock - quantity
  // Evita restos como 0,30000000000000004.
  return Number(result.toFixed(DECIMALS))
}
