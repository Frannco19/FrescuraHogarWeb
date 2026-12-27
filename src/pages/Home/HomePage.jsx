import { API_BASE_URL } from '../../config/env.js'

export default function HomePage() {
  return (
    <>
      <title>Inicio | Frescura Hogar</title>
      <h1>Inicio</h1>
      <p>La base del proyecto está lista. Usá el menú para recorrer las secciones.</p>
      <p>
        Conexión con el backend: <strong>{API_BASE_URL || 'a través de Vite'}</strong>
      </p>
    </>
  )
}
