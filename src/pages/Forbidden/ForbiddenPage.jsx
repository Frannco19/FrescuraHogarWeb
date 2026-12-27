import { Link } from 'react-router'

export default function ForbiddenPage() {
  return (
    <>
      <title>Sin permiso | Frescura Hogar</title>
      <h1>No tenés permiso para ver esta página</h1>
      <p>Solo un administrador puede entrar a esta sección.</p>
      <Link to="/">Volver al inicio</Link>
    </>
  )
}
