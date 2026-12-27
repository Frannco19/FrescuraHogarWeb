import { useEffect, useRef, useState } from 'react'
import Alert from '../../components/Alert.jsx'
import Button from '../../components/Button.jsx'
import ConfirmDialog from '../../components/ConfirmDialog.jsx'
import ExchangeRateNote from '../../components/ExchangeRateNote.jsx'
import Section from '../../components/Section.jsx'
import { BIG_CHANGE_PERCENT } from '../../config/import.js'
import { useToast } from '../../hooks/useToast.js'
import { countChanges, formatChanges, hasBigChange } from '../../utils/importResult.js'
import ImportRows from './ImportRows.jsx'

/** Lo que cambiaría o ya cambió. onApply guarda los cambios y devuelve el resultado nuevo. */
export default function ImportResult({ result, onApply }) {
  const showToast = useToast()
  const [isConfirming, setIsConfirming] = useState(false)
  const topRef = useRef(null)

  // En el celular el resultado queda debajo del formulario: sin esto parecería que no pasó nada.
  useEffect(() => {
    topRef.current.scrollIntoView()
  }, [])

  const { applied, supplierName, exchangeRate, errors } = result
  const changes = formatChanges(countChanges(result))
  const canApply = !applied && errors === 0 && countChanges(result) > 0

  async function handleApply() {
    const newResult = await onApply()
    setIsConfirming(false)
    if (newResult.applied) {
      showToast(`Lista de ${supplierName} importada: ${formatChanges(countChanges(newResult))}.`)
    } else {
      showToast('No se aplicó nada: hay filas con errores.', 'error')
    }
  }

  return (
    <div ref={topRef}>
      <Section
        title={applied ? `Lista importada de ${supplierName}` : `Vista previa de ${supplierName}`}
        action={canApply && <Button onClick={() => setIsConfirming(true)}>Aplicar {changes}</Button>}
      >
        <ResultMessage result={result} />
        {exchangeRate && <ExchangeRateNote exchangeRate={exchangeRate} />}
        {/* Si al aplicar cambia el resultado, los filtros vuelven a empezar. */}
        <ImportRows key={`${applied}-${errors}`} result={result} />

        {isConfirming && (
          <ConfirmDialog
            title={`¿Aplicar ${changes}?`}
            confirmLabel="Aplicar"
            confirmVariant="primary"
            onConfirm={handleApply}
            onClose={() => setIsConfirming(false)}
          >
            <p>
              Se guardan los costos nuevos de {supplierName} y se recalculan los precios de venta que dependen de ellos.
              Todo queda en el historial de cada producto.
            </p>
          </ConfirmDialog>
        )}
      </Section>
    </div>
  )
}

function ResultMessage({ result }) {
  if (result.applied) return <Alert>Los cambios ya están guardados.</Alert>

  if (result.errors > 0) {
    return (
      <Alert type="error">
        {result.errors === 1 ? 'Hay 1 fila con error.' : `Hay ${result.errors} filas con errores.`} Corregí el archivo y
        volvé a elegirlo: mientras haya errores no se aplica ningún cambio.
      </Alert>
    )
  }

  if (countChanges(result) === 0) return <Alert>No hay nada para aplicar: los costos ya están al día.</Alert>

  const bigChanges = result.rows.filter(hasBigChange).length
  if (bigChanges === 0) return null
  return (
    <Alert type="warning">
      {bigChanges === 1 ? 'Hay 1 costo que cambia' : `Hay ${bigChanges} costos que cambian`} un {BIG_CHANGE_PERCENT} % o
      más. Revisá que no sea un error de la lista antes de aplicar.
    </Alert>
  )
}
