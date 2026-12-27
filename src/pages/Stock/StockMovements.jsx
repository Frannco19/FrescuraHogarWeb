import DataTable from '../../components/DataTable.jsx'
import FetchState from '../../components/FetchState.jsx'
import Pagination from '../../components/Pagination.jsx'
import { MOVEMENT_TYPES } from '../../config/stock.js'
import { formatDateTime, formatSignedQuantity, formatStock } from '../../utils/format.js'

const getColumns = (unitOfMeasure) => [
  { header: 'Fecha', render: ({ date }) => formatDateTime(date) },
  { header: 'Movimiento', render: ({ type }) => MOVEMENT_TYPES[type].label },
  {
    header: 'Cantidad',
    render: ({ type, quantity }) => formatSignedQuantity(quantity * MOVEMENT_TYPES[type].sign),
  },
  { header: 'Stock final', render: ({ resultingStock }) => formatStock(resultingStock, unitOfMeasure) },
  {
    header: 'Detalle',
    render: ({ supplierName, reason }) =>
      supplierName || reason ? (
        <>
          {supplierName && <div>{supplierName}</div>}
          {reason && <div>{reason}</div>}
        </>
      ) : null,
  },
  { header: 'Usuario', render: ({ username }) => username },
]

export default function StockMovements({ movementPage, error, reload, unitOfMeasure, onPageChange }) {
  return (
    <FetchState data={movementPage} error={error} onRetry={reload}>
      {movementPage?.total > 0 ? (
        <>
          <p role="status">{movementPage.total === 1 ? '1 movimiento' : `${movementPage.total} movimientos`}</p>
          <DataTable
            caption="Movimientos de stock, del más nuevo al más viejo"
            columns={getColumns(unitOfMeasure)}
            rows={movementPage.items}
          />
          <Pagination page={movementPage.page} totalPages={movementPage.totalPages} onChange={onPageChange} />
        </>
      ) : (
        <p>Este producto todavía no tiene movimientos.</p>
      )}
    </FetchState>
  )
}
