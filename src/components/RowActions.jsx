import Button from './Button.jsx'

/** Botones de cada fila de un ABM. El nombre se suma para los lectores de pantalla. Sin onEdit, no se puede editar. */
export default function RowActions({ name, isActive, disabled, onEdit, onDeactivate, onActivate }) {
  return (
    <>
      {onEdit && (
        <Button variant="secondary" aria-label={`Editar ${name}`} onClick={onEdit}>
          Editar
        </Button>
      )}
      {isActive ? (
        <Button variant="secondary" aria-label={`Desactivar ${name}`} onClick={onDeactivate}>
          Desactivar
        </Button>
      ) : (
        <Button variant="secondary" disabled={disabled} aria-label={`Reactivar ${name}`} onClick={onActivate}>
          Reactivar
        </Button>
      )}
    </>
  )
}
