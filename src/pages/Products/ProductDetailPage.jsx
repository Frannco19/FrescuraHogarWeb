import { Link, useParams } from 'react-router'
import BackLink from '../../components/BackLink.jsx'
import Badge from '../../components/Badge.jsx'
import Button from '../../components/Button.jsx'
import DetailList from '../../components/DetailList.jsx'
import FetchState from '../../components/FetchState.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import { useAbm } from '../../hooks/useAbm.js'
import { useAuth } from '../../hooks/useAuth.js'
import { useProduct } from '../../hooks/useProducts.js'
import { formatStock } from '../../utils/format.js'
import ProductForm from './ProductForm.jsx'
import ProductPrices from './ProductPrices.jsx'

function getDetails(product) {
  const { currentStock, minimumStock, unitOfMeasure } = product

  return [
    { label: 'Código interno', value: product.internalCode },
    { label: 'Código de barras', value: product.barcode },
    { label: 'Categoría', value: product.categoryName },
    {
      label: 'Stock actual',
      value: (
        <>
          {formatStock(currentStock, unitOfMeasure)}
          {product.hasLowStock && product.isActive && <Badge tone="warning">Stock bajo</Badge>}
        </>
      ),
    },
    { label: 'Stock mínimo', value: formatStock(minimumStock, unitOfMeasure) },
    { label: 'Estado', value: product.isActive ? 'Activo' : 'Inactivo' },
  ]
}

export default function ProductDetailPage() {
  const { id } = useParams()
  const { isAdmin } = useAuth()
  const { product, error, reload } = useProduct(id)
  const abm = useAbm({ label: 'el producto', reload })

  return (
    <>
      <BackLink to="/productos">Volver a productos</BackLink>
      <PageHeader title={product?.name ?? 'Producto'}>
        {isAdmin && product && <Button onClick={() => abm.openEdit(product)}>Editar</Button>}
      </PageHeader>

      <FetchState data={product} error={error} onRetry={reload}>
        {product && (
          <>
            <DetailList items={getDetails(product)} />
            <Link to={`/productos/${product.id}/stock`}>Ver stock y movimientos</Link>
            <ProductPrices productId={product.id} />
          </>
        )}
      </FetchState>

      {abm.dialog?.type === 'form' && (
        <ProductForm product={abm.dialog.item} onSaved={abm.handleSaved} onClose={abm.closeDialog} />
      )}
    </>
  )
}
