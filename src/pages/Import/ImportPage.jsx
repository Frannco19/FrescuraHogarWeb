import FetchState from '../../components/FetchState.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import { usePriceImport } from '../../hooks/usePriceImport.js'
import { useSuppliers } from '../../hooks/useSuppliers.js'
import FileHelp from './FileHelp.jsx'
import ImportForm from './ImportForm.jsx'
import ImportResult from './ImportResult.jsx'

export default function ImportPage() {
  const { suppliers, error, reload } = useSuppliers()
  const { result, preview, apply, clear } = usePriceImport()

  return (
    <>
      <PageHeader title="Importar lista de precios" />
      <p>
        Actualizá de una vez los costos de un proveedor con su lista. Primero ves qué va a cambiar, y nada se guarda
        hasta que lo apliques.
      </p>
      <FileHelp />
      <FetchState data={suppliers} error={error} onRetry={reload}>
        <ImportForm suppliers={suppliers} onPreview={preview} onChange={clear} />
      </FetchState>
      {result && <ImportResult result={result} onApply={apply} />}
    </>
  )
}
