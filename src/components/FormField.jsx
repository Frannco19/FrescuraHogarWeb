import { useId } from 'react'
import styles from './FormField.module.css'

/**
 * Etiqueta, campo y mensaje de error. as elige el elemento: 'input',
 * 'textarea' o 'select'. Las demás props van directo al campo.
 */
export default function FormField({ label, error, as: Input = 'input', ...inputProps }) {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <Input
        id={id}
        className={styles.input}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...inputProps}
      />
      {error && (
        <span id={errorId} className={styles.error}>
          {error}
        </span>
      )}
    </div>
  )
}
