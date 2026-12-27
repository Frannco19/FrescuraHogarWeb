import { useAuth } from '../../hooks/useAuth.js'
import DollarPrices from './DollarPrices.jsx'
import LowStockSummary from './LowStockSummary.jsx'

export default function HomePage() {
  const { user } = useAuth()

  return (
    <>
      <title>Inicio | Frescura Hogar</title>
      <h1>Hola, {user.username}</h1>
      <p>Usá el menú para recorrer las secciones.</p>
      <LowStockSummary />
      <DollarPrices />
    </>
  )
}
