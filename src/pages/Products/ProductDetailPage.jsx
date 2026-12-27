import { Link, useParams } from 'react-router'
import Badge from '../../components/Badge.jsx'
import Button from '../../components/Button.jsx'
import DetailList from '../../components/DetailList.jsx'
import FetchState from '../../components/FetchState.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import { useAbm } from '../../hooks/useAbm.js'
import { useAuth } from '../../hooks/useAuth.js'
import { useProduct } from '../../hooks/useProducts.js'
import { formatQuantity } from '../../utils/format.js'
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
          {formatQuantity(currentStock)} {unitOfMeasure}
          {product.hasLowStock && product.isActive && <Badge tone="warning">Stock bajo</Badge>}
        </>
      ),
    },
    { label: 'Stock mínimo', value: `${formatQuantity(minimumStock)} ${unitOfMeasure}` },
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
      <Link to="/productos">Volver a productos</Link>
      <PageHeader title={product?.name ?? 'Producto'}>
        {isAdmin && product && <Button onClick={() => abm.openEdit(product)}>Editar</Button>}
      </PageHeader>

      <FetchState data={product} error={error} onRetry={reload}>
        {product && (
          <>
            <DetailList items={getDetails(product)} />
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
