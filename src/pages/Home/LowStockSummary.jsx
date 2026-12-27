import { Link } from 'react-router'
import Alert from '../../components/Alert.jsx'
import FetchState from '../../components/FetchState.jsx'
import Section from '../../components/Section.jsx'
import { useLowStock } from '../../hooks/useStock.js'

/** Aviso con la cantidad de productos por reponer. */
export default function LowStockSummary() {
  const { products, error, reload } = useLowStock()

  return (
    <Section title="Stock">
      <FetchState data={products} error={error} onRetry={reload}>
        {products?.length > 0 ? (
          <Alert type="warning">
            {products.length === 1 ? 'Hay 1 producto' : `Hay ${products.length} productos`} por reponer.{' '}
            <Link to="/stock">Ver cuáles</Link>
          </Alert>
        ) : (
          <p>No hay nada para reponer.</p>
        )}
      </FetchState>
    </Section>
  )
}
