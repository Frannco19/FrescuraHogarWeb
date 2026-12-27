import Alert from './Alert.jsx'
import Button from './Button.jsx'

/** Muestra children cuando ya hay datos. Antes, el aviso de carga o el error con opción de reintentar. */
export default function FetchState({ data, error, onRetry, children }) {
  if (error) {
    return (
      <>
        <Alert type="error">{error.message}</Alert>
        <Button variant="secondary" onClick={onRetry}>
          Reintentar
        </Button>
      </>
    )
  }

  if (!data) return <p role="status">Cargando…</p>

  return children
}
