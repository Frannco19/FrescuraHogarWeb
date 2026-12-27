import { Link } from 'react-router'
import PlaceholderPage from '../../components/PlaceholderPage.jsx'

export default function ProductsPage() {
  return (
    <PlaceholderPage title="Productos" step={4}>
      <Link to="/productos/1">Ver un producto de ejemplo</Link>
    </PlaceholderPage>
  )
}
