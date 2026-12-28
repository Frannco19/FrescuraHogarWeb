import { useState } from 'react'
import { useParams } from 'react-router'
import Alert from '../../components/Alert.jsx'
import BackLink from '../../components/BackLink.jsx'
import Badge from '../../components/Badge.jsx'
import Button from '../../components/Button.jsx'
import DetailList from '../../components/DetailList.jsx'
import FetchState from '../../components/FetchState.jsx'
import FormActions from '../../components/FormActions.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import Section from '../../components/Section.jsx'
import { STOCK_ACTIONS } from '../../config/stock.js'
import { useProduct } from '../../hooks/useProducts.js'
import { useStockMovements } from '../../hooks/useStock.js'
import { formatStock } from '../../utils/format.js'
import StockMovementForm from './StockMovementForm.jsx'
import StockMovements from './StockMovements.jsx'

/** Stock de un producto: cuánto hay, registrar movimientos y ver los anteriores. */
export default function ProductStockPage() {
  const { id } = useParams()
  const [page, setPage] = useState(1)
  const [action, setAction] = useState(null)
  const { product, error, reload: reloadProduct } = useProduct(id)
  const movements = useStockMovements(id, page)

  function handleSaved() {
    setAction(null)
    setPage(1) // El movimiento nuevo es el primero.
    reloadProduct()
    movements.reload()
  }

  return (
    <>
      <BackLink to={`/productos/${id}`}>Volver al producto</BackLink>
      <PageHeader title={product ? `Stock de ${product.name}` : 'Stock del producto'} />

      <FetchState data={product} error={error} onRetry={reloadProduct}>
        {product && (
          <>
            <ProductStock product={product} onAction={setAction} />
            <Section title="Movimientos">
              <StockMovements {...movements} unitOfMeasure={product.unitOfMeasure} onPageChange={setPage} />
            </Section>
            {action && (
              <StockMovementForm
                product={product}
                action={action}
                onSaved={handleSaved}
                onClose={() => setAction(null)}
              />
            )}
          </>
        )}
      </FetchState>
    </>
  )
}

function ProductStock({ product, onAction }) {
  const { currentStock, minimumStock, unitOfMeasure, hasLowStock, isActive } = product

  return (
    <>
      <DetailList
        items={[
          {
            label: 'Stock actual',
            value: (
              <>
                {formatStock(currentStock, unitOfMeasure)}
                {hasLowStock && isActive && <Badge tone="warning">Stock bajo</Badge>}
              </>
            ),
          },
          { label: 'Stock mínimo', value: formatStock(minimumStock, unitOfMeasure) },
        ]}
      />
      {isActive ? (
        <FormActions>
          <Button onClick={() => onAction(STOCK_ACTIONS.entry)}>Registrar entrada</Button>
          <Button onClick={() => onAction(STOCK_ACTIONS.exit)}>Registrar salida</Button>
          <Button variant="secondary" onClick={() => onAction(STOCK_ACTIONS.adjustment)}>
            Ajustar stock
          </Button>
        </FormActions>
      ) : (
        <Alert type="warning">El producto está inactivo. Para mover su stock, primero hay que reactivarlo.</Alert>
      )}
    </>
  )
}
