import Alert from './Alert.jsx'
import styles from './Form.module.css'

/** Formulario con el error general arriba. La validación es propia, no la del navegador. */
export default function Form({ error, onSubmit, children }) {
  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      {error && <Alert type="error">{error}</Alert>}
      {children}
    </form>
  )
}
