import { CURRENCIES } from '../config/pricing.js'

const money = {
  [CURRENCIES.pesos]: new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }),
  [CURRENCIES.dollars]: new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'USD' }),
}
const quantity = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 3 })
const variation = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 1, signDisplay: 'exceptZero' })
const dateTime = new Intl.DateTimeFormat('es-AR', {
  dateStyle: 'short',
  timeStyle: 'short',
  hourCycle: 'h23',
})

export const formatMoney = (value, currency) => money[currency].format(value)

export const formatPesos = (value) => formatMoney(value, CURRENCIES.pesos)

export const formatQuantity = (value) => quantity.format(value)

/** El backend envía las fechas en UTC. Se muestran en la hora local. */
export const formatDateTime = (date) => dateTime.format(new Date(date))

/** Pasa 12.5 a '+12,5 %'. */
export const formatVariation = (percent) => `${variation.format(percent)} %`

/** Día local como 'AAAA-MM-DD', el formato de los campos de fecha. */
export function toDateInputValue(date) {
  const day = new Date(date)
  const pad = (number) => String(number).padStart(2, '0')
  return `${day.getFullYear()}-${pad(day.getMonth() + 1)}-${pad(day.getDate())}`
}
