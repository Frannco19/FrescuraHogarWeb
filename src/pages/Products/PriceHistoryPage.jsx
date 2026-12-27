import { Link, useParams } from 'react-router'
import PlaceholderPage from '../../components/PlaceholderPage.jsx'

export default function PriceHistoryPage() {
  const { id } = useParams()

  return (
    <PlaceholderPage title={`Historial de precios del producto ${id}`} step={7}>
      <Link to={`/productos/${id}`}>Volver al producto</Link>
    </PlaceholderPage>
  )
}
