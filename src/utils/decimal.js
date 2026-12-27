// Números escritos a mano. Se aceptan coma o punto para los decimales, porque algunos
// teclados numéricos solo tienen uno de los dos.
const DECIMAL_PATTERN = /^\d+([.,]\d+)?$/

// 1.500 puede ser mil quinientos o uno y medio: se pide aclararlo en lugar de adivinar.
const AMBIGUOUS_PATTERN = /^[1-9]\d{0,2}\.\d{3}$/

/** Pasa '12,5' a 12.5. Primero hay que validar el texto con getDecimalError. */
export const parseDecimal = (text) => Number(text.trim().replace(',', '.'))

/** Pasa 12.5 a '12,5', para mostrarlo en un campo editable. */
export const toDecimalText = (value) => String(value).replace('.', ',')

/** Devuelve el mensaje de error, o undefined si el número es válido. */
export function getDecimalError(text, { min, max, decimals }) {
  const value = text.trim()

  if (AMBIGUOUS_PATTERN.test(value)) {
    return `Escribí ${value.replace('.', '')} o ${value.replace('.', ',')}, para que no haya dudas.`
  }
  if (!DECIMAL_PATTERN.test(value)) return 'Ingresá un número sin puntos de miles. Ejemplo: 1500,50'
  if ((value.split(/[.,]/)[1] ?? '').length > decimals) return `Usá hasta ${decimals} decimales.`

  const number = parseDecimal(value)
  if (number < min || number > max) {
    return `Ingresá un número entre ${toDecimalText(min)} y ${max.toLocaleString('es-AR')}.`
  }
  return undefined
}
