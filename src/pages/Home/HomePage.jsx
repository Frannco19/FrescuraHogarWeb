import { useAuth } from '../../hooks/useAuth.js'

export default function HomePage() {
  const { user } = useAuth()

  return (
    <>
      <title>Inicio | Frescura Hogar</title>
      <h1>Hola, {user.username}</h1>
      <p>Usá el menú para recorrer las secciones.</p>
    </>
  )
}
