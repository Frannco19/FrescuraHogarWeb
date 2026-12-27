import MessagePage from '../../components/MessagePage.jsx'

export default function ErrorPage() {
  return (
    <MessagePage title="Algo salió mal">
      <p>Ocurrió un error inesperado. Volvé a cargar la página para intentar de nuevo.</p>
      {/* Un enlace común recarga la app entera y limpia el error. */}
      <a href="/">Volver al inicio</a>
    </MessagePage>
  )
}
