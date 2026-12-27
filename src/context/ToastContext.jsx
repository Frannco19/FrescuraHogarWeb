import { createContext, useCallback, useRef, useState } from 'react'
import Toast from '../components/Toast.jsx'
import styles from './ToastContext.module.css'

export const ToastContext = createContext(null)

/** Avisos breves que confirman una acción. Se muestra solo el último, para no tapar la pantalla. */
export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)
  const nextId = useRef(1)

  const showToast = useCallback((message, type = 'success') => {
    setToast({ id: nextId.current++, message, type })
  }, [])

  const closeToast = useCallback(() => setToast(null), [])

  return (
    <ToastContext value={showToast}>
      {children}
      {/* La región existe siempre: así los lectores de pantalla anuncian cada aviso nuevo. */}
      <div className={styles.region} aria-live="polite">
        {/* El id como key reinicia el tiempo de cada aviso nuevo. */}
        {toast && <Toast key={toast.id} message={toast.message} type={toast.type} onClose={closeToast} />}
      </div>
    </ToastContext>
  )
}
