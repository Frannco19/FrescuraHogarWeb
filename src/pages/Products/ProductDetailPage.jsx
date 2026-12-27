import { Link, useParams } from 'react-router'
import PlaceholderPage from '../../components/PlaceholderPage.jsx'

export default function ProductDetailPage() {
  const { id } = useParams()

  return (
    <PlaceholderPage title={`Producto ${id}`} step={6}>
      <Link to={`/productos/${id}/historial`}>Ver historial de precios</Link>
    </PlaceholderPage>
  )
}
