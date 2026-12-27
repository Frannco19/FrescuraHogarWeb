import { getDecimalError } from './decimal.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+$/

// Cada función devuelve un mensaje por campo con error. Un objeto vacío significa que está todo bien.

export function validateLogin({ email, password }) {
  const errors = {}

  if (!email.trim()) errors.email = 'Ingresá tu email.'
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'El email no es válido. Ejemplo: nombre@correo.com'

  if (!password) errors.password = 'Ingresá tu contraseña.'

  return errors
}

export function validateCategory({ name, description }) {
  const errors = {}

  if (!name.trim()) errors.name = 'Ingresá el nombre.'
  else if (name.trim().length > 100) errors.name = 'El nombre admite hasta 100 caracteres.'

  if (description.trim().length > 500) errors.description = 'La descripción admite hasta 500 caracteres.'

  return errors
}

export function validateProduct({ name, internalCode, barcode, categoryId, unitOfMeasure, minimumStock }) {
  const errors = {}

  if (!name.trim()) errors.name = 'Ingresá el nombre.'
  else if (name.trim().length > 200) errors.name = 'El nombre admite hasta 200 caracteres.'

  if (!internalCode.trim()) errors.internalCode = 'Ingresá el código interno.'
  else if (internalCode.trim().length > 50) errors.internalCode = 'El código interno admite hasta 50 caracteres.'

  if (barcode.trim().length > 50) errors.barcode = 'El código de barras admite hasta 50 caracteres.'

  if (!categoryId) errors.categoryId = 'Elegí una categoría.'

  if (!unitOfMeasure.trim()) errors.unitOfMeasure = 'Ingresá la unidad de medida.'
  else if (unitOfMeasure.trim().length > 20) errors.unitOfMeasure = 'La unidad de medida admite hasta 20 caracteres.'

  const minimumStockError = getDecimalError(minimumStock, { min: 0, max: 999_999_999, decimals: 3 })
  if (minimumStockError) errors.minimumStock = minimumStockError

  return errors
}
