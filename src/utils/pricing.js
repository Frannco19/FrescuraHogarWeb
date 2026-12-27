import { CURRENCIES, STRATEGIES } from '../config/pricing.js'
import { formatPesos, formatQuantity } from './format.js'

/** Explica cómo se calcula el precio de venta. */
export function describeStrategy({ pricingStrategy, strategyValue }) {
  if (pricingStrategy === STRATEGIES.percentage) return `Costo del proveedor preferido más ${formatQuantity(strategyValue)} %`
  if (pricingStrategy === STRATEGIES.fixedAmount) return `Costo del proveedor preferido más ${formatPesos(strategyValue)}`
  return 'Manual: no cambia aunque cambien los costos'
}

/**
 * Precio que resultaría de una estrategia, para mostrarlo antes de guardar. El definitivo lo
 * calcula el backend. Devuelve null si falta un dato, por ejemplo la cotización.
 */
export function estimateSalePrice({ strategy, value, preferred, exchangeRate }) {
  if (strategy === STRATEGIES.manual) return value
  if (!preferred) return null

  const isInDollars = preferred.currency === CURRENCIES.dollars
  if (isInDollars && !exchangeRate) return null

  const cost = isInDollars ? preferred.cost * exchangeRate.rate : preferred.cost
  return strategy === STRATEGIES.percentage ? cost * (1 + value / 100) : cost + value
}
