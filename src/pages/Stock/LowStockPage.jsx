import { useState } from 'react'
import { Link } from 'react-router'
import Button from '../../components/Button.jsx'
import DataTable from '../../components/DataTable.jsx'
import FetchState from '../../components/FetchState.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import Pagination from '../../components/Pagination.jsx'
import Section from '../../components/Section.jsx'
import { STOCK_ACTIONS } from '../../config/stock.js'
import { useLowStock } from '../../hooks/useStock.js'
import { formatStock } from '../../utils/format.js'
import StockMovementForm from './StockMovementForm.jsx'

const PAGE_SIZE = 20

const columns = [
  { header: 'Producto', render: ({ id, name }) => <Link to={`/productos/${id}/stock`}>{name}</Link> },
  { header: 'Código', render: ({ internalCode }) => internalCode },
  { header: 'Categoría', render: ({ categoryName }) => categoryName },
  { header: 'Stock', render: ({ currentStock, unitOfMeasure }) => formatStock(currentStock, unitOfMeasure) },
  { header: 'Mínimo', render: ({ minimumStock, unitOfMeasure }) => formatStock(minimumStock, unitOfMeasure) },
]

/** Productos que llegaron a su stock mínimo, con la entrada de mercadería a mano. */
export default function LowStockPage() {
  const { products, error, reload } = useLowStock()
  const [page, setPage] = useState(1)
  const [entryProduct, setEntryProduct] = useState(null)

  // El backend envía la lista completa: se pagina acá. Al reponer, la última página puede desaparecer.
  const totalPages = Math.max(Math.ceil((products?.length ?? 0) / PAGE_SIZE), 1)
  const currentPage = Math.min(page, totalPages)
  const pageItems = products?.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  function changePage(newPage) {
    setPage(newPage)
    window.scrollTo(0, 0)
  }

  function handleSaved() {
    setEntryProduct(null)
    reload()
  }

  return (
    <>
      <PageHeader title="Stock" />
      <p>
        Para mover el stock de cualquier producto, buscalo en <Link to="/productos">Productos</Link> y tocá «Stock».
      </p>
      <Section title="Productos por reponer">
        <FetchState data={products} error={error} onRetry={reload}>
          {products?.length > 0 ? (
            <>
              <p role="status">
                {products.length === 1 ? '1 producto llegó' : `${products.length} productos llegaron`} a su stock mínimo.
              </p>
              <DataTable
                caption="Productos por reponer"
                columns={columns}
                rows={pageItems}
                renderActions={(product) => (
                  <Button
                    variant="secondary"
                    aria-label={`Registrar entrada de ${product.name}`}
                    onClick={() => setEntryProduct(product)}
                  >
                    Registrar entrada
                  </Button>
                )}
              />
              <Pagination page={currentPage} totalPages={totalPages} onChange={changePage} />
            </>
          ) : (
            <p role="status">No hay nada para reponer: todos los productos superan su stock mínimo.</p>
          )}
        </FetchState>
      </Section>

      {entryProduct && (
        <StockMovementForm
          product={entryProduct}
          action={STOCK_ACTIONS.entry}
          onSaved={handleSaved}
          onClose={() => setEntryProduct(null)}
        />
      )}
    </>
  )
}
