import { STRATEGIES } from '../config/pricing.js'
import { isValidCuit } from './cuit.js'
import { getDecimalError } from './decimal.js'
import { getQuantityError } from './stock.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+$/
const EMAIL_ERROR = 'El email no es válido. Ejemplo: nombre@correo.com'

// Menos números que estos no alcanzan para un teléfono.
const MIN_PHONE_DIGITS = 6

const MIN_PASSWORD_LENGTH = 8
const MAX_PASSWORD_LENGTH = 72

const MAX_AMOUNT = 999_999_999
const MAX_REASON_LENGTH = 500
const REASON_ERROR = `El motivo admite hasta ${MAX_REASON_LENGTH} caracteres.`

// Cada función devuelve un mensaje por campo con error. Un objeto vacío significa que está todo bien.

export function validateLogin({ email, password }) {
  const errors = {}

  if (!email.trim()) errors.email = 'Ingresá tu email.'
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = EMAIL_ERROR

  if (!password) errors.password = 'Ingresá tu contraseña.'

  return errors
}

export function validateUser({ username, email, password }) {
  const errors = {}

  if (!username.trim()) errors.username = 'Ingresá el nombre.'
  else if (username.trim().length > 100) errors.username = 'El nombre admite hasta 100 caracteres.'

  if (!email.trim()) errors.email = 'Ingresá el email.'
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = EMAIL_ERROR
  else if (email.trim().length > 200) errors.email = 'El email admite hasta 200 caracteres.'

  if (!password.trim()) errors.password = 'Ingresá una contraseña.'
  else if (password.length < MIN_PASSWORD_LENGTH || password.length > MAX_PASSWORD_LENGTH) {
    errors.password = `La contraseña debe tener entre ${MIN_PASSWORD_LENGTH} y ${MAX_PASSWORD_LENGTH} caracteres.`
  }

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

  const minimumStockError = getDecimalError(minimumStock, { min: 0, max: MAX_AMOUNT, decimals: 3 })
  if (minimumStockError) errors.minimumStock = minimumStockError

  return errors
}

export function validateSupplier({ businessName, cuit, email, phone }) {
  const errors = {}

  if (!businessName.trim()) errors.businessName = 'Ingresá la razón social.'
  else if (businessName.trim().length > 200) errors.businessName = 'La razón social admite hasta 200 caracteres.'

  if (!cuit.trim()) errors.cuit = 'Ingresá el CUIT.'
  else if (!isValidCuit(cuit)) errors.cuit = 'El CUIT debe tener 11 números. Ejemplo: 30-12345678-9'

  const trimmedEmail = email.trim()
  if (trimmedEmail && !EMAIL_PATTERN.test(trimmedEmail)) errors.email = EMAIL_ERROR
  else if (trimmedEmail.length > 200) errors.email = 'El email admite hasta 200 caracteres.'

  const trimmedPhone = phone.trim()
  if (trimmedPhone && trimmedPhone.replace(/\D/g, '').length < MIN_PHONE_DIGITS) {
    errors.phone = `El teléfono debe tener al menos ${MIN_PHONE_DIGITS} números.`
  } else if (trimmedPhone.length > 50) errors.phone = 'El teléfono admite hasta 50 caracteres.'

  return errors
}

export function validateSupplierCost({ supplierId, supplierCode, cost, reason }) {
  const errors = {}

  if (!supplierId) errors.supplierId = 'Elegí un proveedor.'

  if (!supplierCode.trim()) errors.supplierCode = 'Ingresá el código que usa el proveedor.'
  else if (supplierCode.trim().length > 50) errors.supplierCode = 'El código admite hasta 50 caracteres.'

  const costError = getDecimalError(cost, { min: 0.01, max: MAX_AMOUNT, decimals: 2 })
  if (costError) errors.cost = costError

  if (reason.trim().length > MAX_REASON_LENGTH) errors.reason = REASON_ERROR

  return errors
}

export function validateSalePrice({ strategy, value, reason }, { hasPreferred }) {
  const errors = {}
  const isManual = strategy === STRATEGIES.manual

  if (!isManual && !hasPreferred) {
    errors.strategy = 'Para calcular el precio, primero elegí un proveedor preferido en los costos.'
  }

  // Un precio no puede ser 0, pero sí se puede vender al costo.
  const valueError = getDecimalError(value, { min: isManual ? 0.01 : 0, max: MAX_AMOUNT, decimals: 2 })
  if (valueError) errors.value = valueError

  if (reason.trim().length > MAX_REASON_LENGTH) errors.reason = REASON_ERROR

  return errors
}

export function validateStockMovement({ quantity, reason }, { isAdjustment }) {
  const errors = {}

  const quantityError = getQuantityError(quantity, { isAdjustment })
  if (quantityError) errors.quantity = quantityError

  // Un ajuste sin explicación no se podría revisar después.
  if (isAdjustment && !reason.trim()) errors.reason = 'Ingresá el motivo del ajuste.'
  else if (reason.trim().length > MAX_REASON_LENGTH) errors.reason = REASON_ERROR

  return errors
}
