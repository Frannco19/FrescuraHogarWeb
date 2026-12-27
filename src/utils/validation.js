const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+$/

/** Devuelve un mensaje por cada campo con error. Un objeto vacío significa que está todo bien. */
export function validateLogin({ email, password }) {
  const errors = {}

  if (!email.trim()) errors.email = 'Ingresá tu email.'
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'El email no es válido. Ejemplo: nombre@correo.com'

  if (!password) errors.password = 'Ingresá tu contraseña.'

  return errors
}
