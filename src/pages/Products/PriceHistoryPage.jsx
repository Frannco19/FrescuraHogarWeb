import { useState } from 'react'
import { useParams } from 'react-router'
import BackLink from '../../components/BackLink.jsx'
import Button from '../../components/Button.jsx'
import DataTable from '../../components/DataTable.jsx'
import FetchState from '../../components/FetchState.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import Pagination from '../../components/Pagination.jsx'
import { usePriceHistory } from '../../hooks/usePrices.js'
import { useProduct } from '../../hooks/useProducts.js'
import { formatDateTime, formatMoney, formatPesos, formatVariation } from '../../utils/format.js'
import {
  ALL_CHANGES,
  filterHistory,
  getSupplierNames,
  getVariation,
  isFirstPrice,
  isSale,
} from '../../utils/priceHistory.js'
import PriceHistoryFilters from './PriceHistoryFilters.jsx'

const PAGE_SIZE = 20
const NO_FILTERS = { change: ALL_CHANGES, from: '', to: '' }

const SOURCE_LABELS = {
  Manual: 'Carga manual',
  Import: 'Importación de lista',
  Api: 'Cotización del dólar',
}

const columns = [
  { header: 'Fecha', render: ({ date }) => formatDateTime(date) },
  { header: 'Qué cambió', render: (item) => (isSale(item) ? 'Precio de venta' : `Costo de ${item.supplierName}`) },
  {
    header: 'Antes',
    render: (item) => (isFirstPrice(item) ? null : formatMoney(item.previousPrice, item.previousCurrency)),
  },
  { header: 'Ahora', render: ({ newPrice, currency }) => formatMoney(newPrice, currency) },
  {
    header: 'Variación',
    render: (item) => {
      const variation = getVariation(item)
      return variation === null ? null : formatVariation(variation)
    },
  },
  {
    header: 'Origen',
    render: ({ source, reason, exchangeRateUsed }) => (
      <>
        {SOURCE_LABELS[source]}
        {reason && <div>{reason}</div>}
        {exchangeRateUsed && <div>Dólar a {formatPesos(exchangeRateUsed)}</div>}
      </>
    ),
  },
  { header: 'Usuario', render: ({ username }) => username },
]

export default function PriceHistoryPage() {
  const { id } = useParams()
  const { product } = useProduct(id)
  const { history, error, reload } = usePriceHistory(id)
  const [filters, setFilters] = useState(NO_FILTERS)
  const [page, setPage] = useState(1)

  function changeFilters(changes) {
    setFilters((current) => ({ ...current, ...changes }))
    setPage(1)
  }

  // El backend envía el historial completo del producto: se filtra y se pagina acá.
  const visibleHistory = filterHistory(history ?? [], filters)
  const totalPages = Math.ceil(visibleHistory.length / PAGE_SIZE)
  const pageItems = visibleHistory.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function changePage(newPage) {
    setPage(newPage)
    window.scrollTo(0, 0)
  }

  return (
    <>
      <BackLink to={`/productos/${id}`}>Volver al producto</BackLink>
      <PageHeader title={product ? `Historial de precios de ${product.name}` : 'Historial de precios'} />

      <FetchState data={history} error={error} onRetry={reload}>
        {history?.length === 0 ? (
          <p>Este producto todavía no tiene cambios de precio.</p>
        ) : (
          <>
            <PriceHistoryFilters
              filters={filters}
              supplierNames={getSupplierNames(history ?? [])}
              onChange={changeFilters}
            />
            <p role="status">{getSummary(visibleHistory.length)}</p>
            {visibleHistory.length > 0 ? (
              <DataTable caption="Cambios de precio, del más nuevo al más viejo" columns={columns} rows={pageItems} />
            ) : (
              <Button variant="secondary" onClick={() => changeFilters(NO_FILTERS)}>
                Limpiar filtros
              </Button>
            )}
            <Pagination page={page} totalPages={totalPages} onChange={changePage} />
          </>
        )}
      </FetchState>
    </>
  )
}

function getSummary(count) {
  if (count === 0) return 'Ningún cambio coincide con los filtros.'
  return count === 1 ? '1 cambio' : `${count} cambios`
}
