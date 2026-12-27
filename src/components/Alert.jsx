import styles from './Alert.module.css'

/** Aviso para toda la pantalla. Los lectores de pantalla lo anuncian al aparecer. type: 'info', 'warning' o 'error'. */
export default function Alert({ type = 'info', children }) {
  return (
    <p role={type === 'error' ? 'alert' : 'status'} className={`${styles.alert} ${styles[type]}`}>
      {children}
    </p>
  )
}
