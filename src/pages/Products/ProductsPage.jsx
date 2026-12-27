import { useEffect } from 'react'
import { Link } from 'react-router'
import Badge from '../../components/Badge.jsx'
import Button from '../../components/Button.jsx'
import ButtonLink from '../../components/ButtonLink.jsx'
import ConfirmDialog from '../../components/ConfirmDialog.jsx'
import DataTable from '../../components/DataTable.jsx'
import FetchState from '../../components/FetchState.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import Pagination from '../../components/Pagination.jsx'
import RowActions from '../../components/RowActions.jsx'
import { useAbm } from '../../hooks/useAbm.js'
import { useAuth } from '../../hooks/useAuth.js'
import { useProductFilters } from '../../hooks/useProductFilters.js'
import { useProducts } from '../../hooks/useProducts.js'
import { activateProduct, deactivateProduct } from '../../services/productService.js'
import { formatPesos, formatStock } from '../../utils/format.js'
import ProductFilters from './ProductFilters.jsx'
import ProductForm from './ProductForm.jsx'

const columns = [
  {
    header: 'Producto',
    render: ({ id, name, isActive }) => (
      <>
        <Link to={`/productos/${id}`}>{name}</Link>
        {!isActive && <Badge>Inactivo</Badge>}
      </>
    ),
  },
  { header: 'Código', render: ({ internalCode }) => internalCode },
  { header: 'Categoría', render: ({ categoryName }) => categoryName },
  { header: 'Precio', render: ({ salePrice }) => (salePrice > 0 ? formatPesos(salePrice) : 'Sin precio') },
  {
    header: 'Stock',
    render: ({ currentStock, unitOfMeasure, hasLowStock, isActive }) => (
      <>
        {formatStock(currentStock, unitOfMeasure)}
        {hasLowStock && isActive && <Badge tone="warning">Stock bajo</Badge>}
      </>
    ),
  },
]

export default function ProductsPage() {
  const { isAdmin } = useAuth()
  const { filters, changeFilters } = useProductFilters()
  const { productPage, error, isLoading, reload } = useProducts(filters)
  const abm = useAbm({ label: 'el producto', activate: activateProduct, deactivate: deactivateProduct, reload })

  // Al desactivar el último producto de la última página, esa página deja de existir.
  const lastPage = Math.max(productPage?.totalPages ?? 1, 1)
  const isPastLastPage = !isLoading && !error && filters.page > lastPage
  useEffect(() => {
    if (isPastLastPage) changeFilters({ page: lastPage }, { replace: true })
  })

  const hasFilters = Boolean(filters.search || filters.categoryId)

  const renderActions = (product) => (
    <>
      <ButtonLink variant="secondary" to={`/productos/${product.id}`} aria-label={`Precios de ${product.name}`}>
        Precios
      </ButtonLink>
      <ButtonLink
        variant="secondary"
        to={`/productos/${product.id}/stock`}
        aria-label={`Stock de ${product.name}`}
      >
        Stock
      </ButtonLink>
      {isAdmin && (
        <RowActions
          name={product.name}
          isActive={product.isActive}
          disabled={isLoading}
          onEdit={() => abm.openEdit(product)}
          onDeactivate={() => abm.openDeactivate(product)}
          onActivate={() => abm.handleActivate(product)}
        />
      )}
    </>
  )

  return (
    <>
      <PageHeader title="Productos">
        {isAdmin && <Button onClick={abm.openCreate}>Nuevo producto</Button>}
      </PageHeader>

      <ProductFilters filters={filters} onChange={changeFilters} />

      <FetchState data={productPage} error={error} onRetry={reload}>
        {productPage?.total > 0 ? (
          <>
            <p role="status">
              {isLoading ? 'Buscando…' : `${productPage.total} ${productPage.total === 1 ? 'producto' : 'productos'}`}
            </p>
            <DataTable
              caption="Productos"
              columns={columns}
              rows={productPage.items}
              renderActions={renderActions}
            />
            <Pagination
              page={productPage.page}
              totalPages={productPage.totalPages}
              onChange={(page) => changeFilters({ page })}
            />
          </>
        ) : (
          <>
            <p role="status">
              {hasFilters ? 'Ningún producto coincide con la búsqueda.' : 'Todavía no hay productos para mostrar.'}
            </p>
            {hasFilters && (
              <Button variant="secondary" onClick={() => changeFilters({ search: '', categoryId: '' })}>
                Limpiar filtros
              </Button>
            )}
          </>
        )}
      </FetchState>

      {abm.dialog?.type === 'form' && (
        <ProductForm product={abm.dialog.item} onSaved={abm.handleSaved} onClose={abm.closeDialog} />
      )}
      {abm.dialog?.type === 'deactivate' && (
        <ConfirmDialog
          title={`¿Desactivar «${abm.dialog.item.name}»?`}
          confirmLabel="Desactivar"
          onConfirm={abm.handleDeactivate}
          onClose={abm.closeDialog}
        >
          <p>Deja de aparecer en los listados, pero su historial se conserva. Lo podés reactivar cuando quieras.</p>
        </ConfirmDialog>
      )}
    </>
  )
}
