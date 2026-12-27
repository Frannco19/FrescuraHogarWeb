import { useId, useLayoutEffect, useRef } from 'react'
import styles from './Modal.module.css'

/**
 * Ventana sobre la página. Usa <dialog>, que ya resuelve el foco y la tecla Escape.
 * Se muestra mientras está montada. Con isBusy no se puede cerrar.
 */
export default function Modal({ title, isBusy = false, onClose, children }) {
  const dialogRef = useRef(null)
  const titleId = useId()

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    dialog.showModal()
    return () => dialog.close() // Devuelve el foco al botón que la abrió.
  }, [])

  function handleCancel(event) {
    event.preventDefault()
    if (!isBusy) onClose()
  }

  // El navegador puede cerrarla igual si se insiste con Escape: hay que enterarse.
  function handleClose() {
    if (dialogRef.current && !dialogRef.current.open) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.modal}
      aria-labelledby={titleId}
      onCancel={handleCancel}
      onClose={handleClose}
    >
      <h2 id={titleId} className={styles.title}>
        {title}
      </h2>
      {children}
    </dialog>
  )
}
