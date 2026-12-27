import { useSearchParams } from 'react-router'

/**
 * Filtros del listado de productos. Se guardan en la dirección de la página, para
 * conservarlos al recargar o al volver desde el detalle.
 */
export function useProductFilters() {
  const [params, setParams] = useSearchParams()

  const page = Number(params.get('pagina'))
  const categoryId = params.get('categoria') ?? ''
  const filters = {
    search: params.get('buscar') ?? '',
    categoryId: /^\d+$/.test(categoryId) ? categoryId : '',
    includeInactive: params.get('inactivos') === 'si',
    page: Number.isInteger(page) && page > 0 ? page : 1,
  }

  /** Aplica cambios. Si no se indica otra página, vuelve a la primera. */
  function changeFilters(changes, { replace = !('page' in changes) } = {}) {
    const next = { ...filters, page: 1, ...changes }
    const nextParams = new URLSearchParams()
    if (next.search) nextParams.set('buscar', next.search)
    if (next.categoryId) nextParams.set('categoria', next.categoryId)
    if (next.includeInactive) nextParams.set('inactivos', 'si')
    if (next.page > 1) nextParams.set('pagina', next.page)

    // Solo cambiar de página suma un paso al botón Atrás del navegador.
    setParams(nextParams, { replace, preventScrollReset: replace })
  }

  return { filters, changeFilters }
}
