import { Link } from 'react-router'
import MessagePage from '../../components/MessagePage.jsx'

export default function LoginPage() {
  return (
    <MessagePage title="Ingresar">
      <p>Esta pantalla se construye en el Paso 2.</p>
      <Link to="/">Ir al inicio</Link>
    </MessagePage>
  )
}
