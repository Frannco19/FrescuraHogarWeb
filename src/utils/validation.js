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
