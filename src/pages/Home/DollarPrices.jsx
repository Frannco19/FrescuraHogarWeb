import { useState } from 'react'
import Button from '../../components/Button.jsx'
import ConfirmDialog from '../../components/ConfirmDialog.jsx'
import DataTable from '../../components/DataTable.jsx'
import ExchangeRateNote from '../../components/ExchangeRateNote.jsx'
import FetchState from '../../components/FetchState.jsx'
import FormActions from '../../components/FormActions.jsx'
import Modal from '../../components/Modal.jsx'
import Section from '../../components/Section.jsx'
import { useAuth } from '../../hooks/useAuth.js'
import { useExchangeRate } from '../../hooks/usePrices.js'
import { useToast } from '../../hooks/useToast.js'
import { recalculateDollarPrices } from '../../services/priceService.js'
import { formatPesos } from '../../utils/format.js'

const columns = [
  { header: 'Producto', render: ({ productName }) => productName },
  { header: 'Antes', render: ({ previousPrice }) => formatPesos(previousPrice) },
  { header: 'Ahora', render: ({ newPrice }) => formatPesos(newPrice) },
]

/** Cotización del dólar y, para un administrador, el recálculo de los precios que dependen de ella. */
export default function DollarPrices() {
  const { isAdmin } = useAuth()
  const showToast = useToast()
  const { exchangeRate, error, reload } = useExchangeRate()
  const [isConfirming, setIsConfirming] = useState(false)
  const [updatedProducts, setUpdatedProducts] = useState([])

  async function handleRecalculate() {
    const result = await recalculateDollarPrices()
    setIsConfirming(false)
    setUpdatedProducts(result.updatedProducts)
    reload()
    if (result.updatedProducts.length === 0) showToast('Los precios ya estaban al día: no cambió ninguno.')
  }

  return (
    <Section
      title="Dólar"
      action={
        isAdmin && exchangeRate && <Button onClick={() => setIsConfirming(true)}>Recalcular precios</Button>
      }
    >
      <FetchState data={exchangeRate} error={error} onRetry={reload}>
        {exchangeRate && <ExchangeRateNote exchangeRate={exchangeRate} />}
      </FetchState>

      {isConfirming && (
        <ConfirmDialog
          title="¿Recalcular los precios en dólares?"
          confirmLabel="Recalcular"
          confirmVariant="primary"
          onConfirm={handleRecalculate}
          onClose={() => setIsConfirming(false)}
        >
          <p>
            Se actualizan los precios de venta que se calculan sobre un costo en dólares. Los precios manuales no
            cambian.
          </p>
          {exchangeRate && <ExchangeRateNote exchangeRate={exchangeRate} />}
        </ConfirmDialog>
      )}
      {updatedProducts.length > 0 && (
        <Modal
          title={updatedProducts.length === 1 ? 'Cambió 1 precio' : `Cambiaron ${updatedProducts.length} precios`}
          onClose={() => setUpdatedProducts([])}
        >
          <DataTable
            caption="Precios actualizados"
            columns={columns}
            rows={updatedProducts.map((product) => ({ ...product, id: product.productId }))}
          />
          <FormActions>
            <Button onClick={() => setUpdatedProducts([])}>Listo</Button>
          </FormActions>
        </Modal>
      )}
    </Section>
  )
}
