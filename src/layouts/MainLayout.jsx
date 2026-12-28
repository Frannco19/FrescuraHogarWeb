import { useEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import Header from './Header.jsx'
import styles from './MainLayout.module.css'

export default function MainLayout() {
  const { pathname } = useLocation()
  const mainRef = useRef(null)
  const lastPathname = useRef(pathname)

  // Al cambiar de pantalla no se recarga la página: sin esto, quien usa teclado o lector de
  // pantalla seguiría parado en el menú o en un botón que ya no existe.
  useEffect(() => {
    if (lastPathname.current === pathname) return
    lastPathname.current = pathname
    mainRef.current.focus({ preventScroll: true })
  }, [pathname])

  function handleSkip(event) {
    event.preventDefault() // Sin sumar #contenido a la dirección.
    mainRef.current.focus()
  }

  return (
    <>
      <a href="#contenido" className={styles.skip} onClick={handleSkip}>
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido" ref={mainRef} tabIndex={-1} className={styles.main}>
        <Outlet />
      </main>
      <ScrollRestoration />
    </>
  )
}
