import { Link } from 'react-router'
import MessagePage from '../../components/MessagePage.jsx'

export default function NotFoundPage() {
  return (
    <MessagePage title="Página no encontrada">
      <p>La dirección no existe o cambió de lugar.</p>
      <Link to="/">Volver al inicio</Link>
    </MessagePage>
  )
}
