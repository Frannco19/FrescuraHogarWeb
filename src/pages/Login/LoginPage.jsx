import { useState } from 'react'
import Alert from '../../components/Alert.jsx'
import Button from '../../components/Button.jsx'
import FormField from '../../components/FormField.jsx'
import { useAuth } from '../../hooks/useAuth.js'
import { validateLogin } from '../../utils/validation.js'
import styles from './LoginPage.module.css'

export default function LoginPage() {
  const { login, endReason } = useAuth()
  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleChange({ target: { name, value } }) {
    setValues((current) => ({ ...current, [name]: value }))
    // El error se borra al corregir el campo.
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget

    const validationErrors = validateLogin(values)
    setErrors(validationErrors)
    setFormError('')

    const [firstInvalid] = Object.keys(validationErrors)
    if (firstInvalid) {
      form.elements[firstInvalid].focus()
      return
    }

    setIsSubmitting(true)
    try {
      // Al iniciar la sesión, GuestRoute lleva a la página pedida.
      await login(values.email.trim(), values.password)
    } catch (error) {
      setErrors(error.fieldErrors ?? {})
      setFormError(error.message)
      setIsSubmitting(false)
    }
  }

  return (
    <main className={styles.page}>
      <title>Ingresar | Frescura Hogar</title>
      <form className={styles.card} onSubmit={handleSubmit} noValidate>
        <h1 className={styles.title}>Frescura Hogar</h1>
        {endReason === 'expired' && !formError && <Alert>Tu sesión venció. Ingresá de nuevo para continuar.</Alert>}
        {formError && <Alert type="error">{formError}</Alert>}
        <FormField
          label="Email"
          name="email"
          type="email"
          autoComplete="username"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
        />
        <FormField
          label="Contraseña"
          name="password"
          type="password"
          autoComplete="current-password"
          value={values.password}
          onChange={handleChange}
          error={errors.password}
        />
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Ingresando…' : 'Ingresar'}
        </Button>
      </form>
    </main>
  )
}
