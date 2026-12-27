import styles from './FormActions.module.css'

/** Botones al pie de un formulario o diálogo. La acción principal va primero. */
export default function FormActions({ children }) {
  return <div className={styles.actions}>{children}</div>
}
