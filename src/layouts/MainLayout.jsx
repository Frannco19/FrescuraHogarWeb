import { Outlet, ScrollRestoration } from 'react-router'
import Header from './Header.jsx'
import styles from './MainLayout.module.css'

export default function MainLayout() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
      <ScrollRestoration />
    </>
  )
}
