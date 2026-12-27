import { BIG_CHANGE_PERCENT, ROW_STATUSES } from '../config/import.js'

export const ALL_ROWS = 'all'
export const BIG_CHANGES = 'bigChanges'

export const hasBigChange = ({ costChangePercent }) => Math.abs(costChangePercent ?? 0) >= BIG_CHANGE_PERCENT

/** Filtros con la cantidad de filas de cada uno. Los que no tienen filas no aparecen. */
export function getRowFilters(result) {
  return [
    { id: ALL_ROWS, label: 'Todas', count: result.totalRows },
    { id: ROW_STATUSES.error, label: 'Con error', count: result.errors },
    { id: BIG_CHANGES, label: 'Cambios grandes', count: result.rows.filter(hasBigChange).length },
    { id: ROW_STATUSES.updated, label: 'Cambian de costo', count: result.updated },
    { id: ROW_STATUSES.new, label: 'Nuevas', count: result.new },
    { id: ROW_STATUSES.unchanged, label: 'Sin cambios', count: result.unchanged },
    { id: ROW_STATUSES.skipped, label: 'Omitidas', count: result.skipped },
  ].filter(({ count }) => count > 0)
}

export function filterRows(rows, filter) {
  if (filter === ALL_ROWS) return rows
  if (filter === BIG_CHANGES) return rows.filter(hasBigChange)
  return rows.filter(({ status }) => status === filter)
}

/** Filas que modifican algo: costos que cambian y productos que se vinculan al proveedor. */
export const countChanges = (result) => result.updated + result.new

/** Cantidad con su palabra: '1 cambio' o '12 cambios'. */
export const formatChanges = (count) => (count === 1 ? '1 cambio' : `${count} cambios`)
