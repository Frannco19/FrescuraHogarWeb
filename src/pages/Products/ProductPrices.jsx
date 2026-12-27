import { useState } from 'react'
import { Link } from 'react-router'
import Alert from '../../components/Alert.jsx'
import Badge from '../../components/Badge.jsx'
import Button from '../../components/Button.jsx'
import ConfirmDialog from '../../components/ConfirmDialog.jsx'
import DataTable from '../../components/DataTable.jsx'
import DetailList from '../../components/DetailList.jsx'
import ExchangeRateNote from '../../components/ExchangeRateNote.jsx'
import FetchState from '../../components/FetchState.jsx'
import Section from '../../components/Section.jsx'
import { CURRENCIES } from '../../config/pricing.js'
import { useAuth } from '../../hooks/useAuth.js'
import { useProductPrices } from '../../hooks/usePrices.js'
import { useToast } from '../../hooks/useToast.js'
import { removeSupplierCost, setPreferredSupplier } from '../../services/priceService.js'
import { formatMoney, formatPesos } from '../../utils/format.js'
import { describeStrategy } from '../../utils/pricing.js'
import SalePriceForm from './SalePriceForm.jsx'
import SupplierCostForm from './SupplierCostForm.jsx'

const columns = [
  {
    header: 'Proveedor',
    render: ({ businessName, isPreferred }) => (
      <>
        {businessName}
        {isPreferred && <Badge>Preferido</Badge>}
      </>
    ),
  },
  { header: 'Código', render: ({ supplierCode }) => supplierCode },
  { header: 'Costo', render: ({ cost, currency }) => formatMoney(cost, currency) },
  { header: 'En pesos', render: ({ costInPesos }) => costInPesos && formatPesos(costInPesos) },
]

/** Precio de venta y costos por proveedor de un producto. Solo un administrador los modifica. */
export default function ProductPrices({ productId }) {
  const { isAdmin } = useAuth()
  const showToast = useToast()
  const { prices, error, isLoading, reload } = useProductPrices(productId)

  // { type: 'salePrice' | 'cost' | 'remove', supplierCost }, o null si no hay ninguna ventana abierta.
  const [dialog, setDialog] = useState(null)
  const [isChangingPreferred, setIsChangingPreferred] = useState(false)
  const closeDialog = () => setDialog(null)

  /** Avisa el resultado y, si el cambio movió el precio de venta, también lo informa. */
  function finish(message, newPrices) {
    const priceChanged = newPrices.salePrice !== prices.salePrice
    closeDialog()
    showToast(priceChanged ? `${message} El precio de venta pasó a ${formatPesos(newPrices.salePrice)}.` : message)
    reload()
  }

  function handleCostSaved(newPrices, supplierId) {
    const { businessName } = newPrices.suppliers.find((supplier) => supplier.supplierId === supplierId)
    finish(`Se guardó el costo de «${businessName}».`, newPrices)
  }

  async function handlePreferred({ supplierId, businessName }) {
    setIsChangingPreferred(true)
    try {
      const newPrices = await setPreferredSupplier(productId, supplierId)
      finish(`«${businessName}» es el proveedor preferido.`, newPrices)
    } catch (failure) {
      showToast(failure.message, 'error')
    } finally {
      setIsChangingPreferred(false)
    }
  }

  async function handleRemove() {
    const { supplierId, businessName } = dialog.supplierCost
    const newPrices = await removeSupplierCost(productId, supplierId)
    finish(`Se quitó a «${businessName}» de este producto.`, newPrices)
  }

  const renderActions = (supplierCost) => (
    <>
      <Button
        variant="secondary"
        aria-label={`Editar costo de ${supplierCost.businessName}`}
        onClick={() => setDialog({ type: 'cost', supplierCost })}
      >
        Editar
      </Button>
      {!supplierCost.isPreferred && (
        <Button
          variant="secondary"
          disabled={isLoading || isChangingPreferred}
          aria-label={`Preferir a ${supplierCost.businessName}`}
          onClick={() => handlePreferred(supplierCost)}
        >
          Preferir
        </Button>
      )}
      <Button
        variant="secondary"
        aria-label={`Quitar a ${supplierCost.businessName}`}
        onClick={() => setDialog({ type: 'remove', supplierCost })}
      >
        Quitar
      </Button>
    </>
  )

  const hasDollarCosts = prices?.suppliers.some(({ currency }) => currency === CURRENCIES.dollars)
  const hasPreferred = prices?.suppliers.some(({ isPreferred }) => isPreferred)

  return (
    <FetchState data={prices} error={error} onRetry={reload}>
      {prices && (
        <>
          <Section
            title="Precio de venta"
            action={isAdmin && <Button onClick={() => setDialog({ type: 'salePrice' })}>Cambiar precio</Button>}
          >
            <DetailList
              items={[
                { label: 'Precio', value: prices.salePrice > 0 ? formatPesos(prices.salePrice) : 'Sin precio' },
                { label: 'Cómo se define', value: describeStrategy(prices) },
              ]}
            />
            <Link to={`/productos/${productId}/historial`}>Ver historial de precios</Link>
          </Section>

          <Section
            title="Costos por proveedor"
            action={isAdmin && <Button onClick={() => setDialog({ type: 'cost' })}>Agregar proveedor</Button>}
          >
            {prices.exchangeRate && <ExchangeRateNote exchangeRate={prices.exchangeRate} />}
            {hasDollarCosts && !prices.exchangeRate && (
              <Alert type="warning">
                No se pudo obtener la cotización del dólar. Los costos en dólares se muestran sin convertir.
              </Alert>
            )}
            {prices.suppliers.length > 0 && !hasPreferred && (
              <Alert type="warning">Ningún proveedor es el preferido. Elegí uno para calcular el precio de venta.</Alert>
            )}
            {prices.suppliers.length > 0 ? (
              <DataTable
                caption="Costos por proveedor, del más barato al más caro"
                columns={columns}
                rows={prices.suppliers.map((supplier) => ({ ...supplier, id: supplier.supplierId }))}
                renderActions={isAdmin ? renderActions : undefined}
              />
            ) : (
              <p>Este producto todavía no tiene proveedores.</p>
            )}
          </Section>

          {dialog?.type === 'salePrice' && (
            <SalePriceForm
              prices={prices}
              onSaved={(newPrices) => finish('Se guardó el precio de venta.', newPrices)}
              onClose={closeDialog}
            />
          )}
          {dialog?.type === 'cost' && (
            <SupplierCostForm
              prices={prices}
              supplierCost={dialog.supplierCost}
              onSaved={handleCostSaved}
              onClose={closeDialog}
            />
          )}
          {dialog?.type === 'remove' && (
            <ConfirmDialog
              title={`¿Quitar a «${dialog.supplierCost.businessName}»?`}
              confirmLabel="Quitar"
              onConfirm={handleRemove}
              onClose={closeDialog}
            >
              <p>Deja de figurar en este producto, pero su historial de costos se conserva.</p>
            </ConfirmDialog>
          )}
        </>
      )}
    </FetchState>
  )
}
