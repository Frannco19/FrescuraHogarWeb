import Alert from '../../components/Alert.jsx'
import Button from '../../components/Button.jsx'
import Form from '../../components/Form.jsx'
import FormField from '../../components/FormField.jsx'
import { useAuth } from '../../hooks/useAuth.js'
import { useForm } from '../../hooks/useForm.js'
import { validateLogin } from '../../utils/validation.js'
import styles from './LoginPage.module.css'

export default function LoginPage() {
  const { login, endReason } = useAuth()
  const { getFieldProps, formError, isSubmitting, handleSubmit } = useForm({
    initialValues: { email: '', password: '' },
    validate: validateLogin,
    // Al iniciar la sesión, GuestRoute lleva a la página pedida.
    onSubmit: ({ email, password }) => login(email.trim(), password),
  })

  return (
    <main className={styles.page}>
      <title>Ingresar | Frescura Hogar</title>
      <div className={styles.card}>
        <h1 className={styles.title}>Frescura Hogar</h1>
        <Form error={formError} onSubmit={handleSubmit}>
          {endReason === 'expired' && !formError && (
            <Alert>Tu sesión venció. Ingresá de nuevo para continuar.</Alert>
          )}
          <FormField label="Email" type="email" autoComplete="username" {...getFieldProps('email')} />
          <FormField
            label="Contraseña"
            type="password"
            autoComplete="current-password"
            {...getFieldProps('password')}
          />
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Ingresando…' : 'Ingresar'}
          </Button>
        </Form>
      </div>
    </main>
  )
}
