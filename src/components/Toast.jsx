import { useEffect } from 'react'
import styles from './Toast.module.css'

const VISIBLE_MS = 5000

export default function Toast({ message, type, onClose }) {
  // Los errores quedan a la vista hasta que la persona los cierra.
  useEffect(() => {
    if (type === 'error') return undefined

    const timer = setTimeout(onClose, VISIBLE_MS)
    return () => clearTimeout(timer)
  }, [type, onClose])

  return (
    <div className={`${styles.toast} ${styles[type]}`}>
      <span>{message}</span>
      <button type="button" className={styles.close} aria-label="Cerrar aviso" onClick={onClose}>
        ×
      </button>
    </div>
  )
}
