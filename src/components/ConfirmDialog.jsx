import { useState } from 'react'
import Alert from './Alert.jsx'
import Button from './Button.jsx'
import FormActions from './FormActions.jsx'
import Modal from './Modal.jsx'

/** Pide confirmación. Si onConfirm falla, muestra el motivo y queda abierto. */
export default function ConfirmDialog({ title, confirmLabel, confirmVariant = 'danger', onConfirm, onClose, children }) {
  const [error, setError] = useState('')
  const [isBusy, setIsBusy] = useState(false)

  async function handleConfirm() {
    setError('')
    setIsBusy(true)
    try {
      await onConfirm()
    } catch (failure) {
      setError(failure.message)
    } finally {
      setIsBusy(false)
    }
  }

  return (
    <Modal title={title} isBusy={isBusy} onClose={onClose}>
      {children}
      {error && <Alert type="error">{error}</Alert>}
      <FormActions>
        <Button variant={confirmVariant} disabled={isBusy} onClick={handleConfirm}>
          {isBusy ? 'Procesando…' : confirmLabel}
        </Button>
        <Button variant="secondary" disabled={isBusy} onClick={onClose}>
          Cancelar
        </Button>
      </FormActions>
    </Modal>
  )
}
