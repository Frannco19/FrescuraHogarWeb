import { useRef, useState } from 'react'
import Badge from '../../components/Badge.jsx'
import DataTable from '../../components/DataTable.jsx'
import Pagination from '../../components/Pagination.jsx'
import { ROW_STATUSES } from '../../config/import.js'
import { formatMoney, formatPesos, formatVariation } from '../../utils/format.js'
import { ALL_ROWS, filterRows, getRowFilters, hasBigChange } from '../../utils/importResult.js'
import styles from './ImportRows.module.css'

const PAGE_SIZE = 50

const STATUS_LABELS = {
  [ROW_STATUSES.updated]: 'Cambia el costo',
  [ROW_STATUSES.new]: 'Se vincula al proveedor',
  [ROW_STATUSES.unchanged]: 'Sin cambios',
  [ROW_STATUSES.skipped]: 'Se omite',
  [ROW_STATUSES.error]: 'Error',
}

const columns = [
  { header: 'Producto', render: ({ productName }) => productName ?? 'Producto sin identificar' },
  {
    header: 'Código',
    render: ({ supplierCode }) => (supplierCode ? <div className={styles.code}>{supplierCode}</div> : null),
  },
  { header: 'Costo', render: renderCost },
  { header: 'Precio de venta', render: renderSalePrice },
  {
    header: 'Resultado',
    render: ({ status, message }) => (
      <>
        <span className={status === ROW_STATUSES.error ? styles.error : undefined}>{STATUS_LABELS[status]}</span>
        {message && <div>{message}</div>}
      </>
    ),
  },
  { header: 'Fila', render: ({ rowNumber }) => rowNumber },
]

function renderCost(row) {
  const { previousCost, previousCurrency, newCost, currency, costChangePercent, status } = row
  if (newCost === null) return null

  const cost = formatMoney(newCost, currency)
  if (status !== ROW_STATUSES.updated) return cost
  return (
    <>
      <Change from={formatMoney(previousCost, previousCurrency)} to={cost} />
      {costChangePercent !== null && (
        <div>
          {formatVariation(costChangePercent)}
          {hasBigChange(row) && <Badge tone="warning">Revisar</Badge>}
        </div>
      )}
    </>
  )
}

function renderSalePrice({ previousSalePrice, newSalePrice }) {
  if (newSalePrice === null || newSalePrice === previousSalePrice) {
    return previousSalePrice ? formatPesos(previousSalePrice) : null
  }
  return <Change from={formatPesos(previousSalePrice)} to={formatPesos(newSalePrice)} />
}

function Change({ from, to }) {
  return (
    <>
      <span className={styles.previous}>{from}</span> → <strong>{to}</strong>
    </>
  )
}

/** Filas de la lista, con un filtro por resultado que muestra cuántas hay de cada uno. */
export default function ImportRows({ result }) {
  const [filter, setFilter] = useState(ALL_ROWS)
  const [page, setPage] = useState(1)
  const topRef = useRef(null)

  // El backend envía todas las filas: se filtran y se paginan acá.
  const rows = filterRows(result.rows, filter)
  const pageRows = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function changeFilter(newFilter) {
    setFilter(newFilter)
    setPage(1)
  }

  function changePage(newPage) {
    setPage(newPage)
    topRef.current.scrollIntoView()
  }

  return (
    <>
      <div ref={topRef} className={styles.filters} role="group" aria-label="Filas para mostrar">
        {getRowFilters(result).map(({ id, label, count }) => (
          <button
            key={id}
            type="button"
            className={styles.filter}
            aria-pressed={id === filter}
            onClick={() => changeFilter(id)}
          >
            {label} ({count})
          </button>
        ))}
      </div>
      <DataTable
        caption="Filas de la lista"
        columns={columns}
        rows={pageRows.map((row) => ({ ...row, id: row.rowNumber }))}
      />
      <Pagination page={page} totalPages={Math.ceil(rows.length / PAGE_SIZE)} onChange={changePage} />
    </>
  )
}
