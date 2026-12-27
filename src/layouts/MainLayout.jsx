import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'
import styles from './MainLayout.module.css'

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/productos', label: 'Productos' },
  { to: '/categorias', label: 'Categorías' },
  { to: '/proveedores', label: 'Proveedores' },
  { to: '/importar', label: 'Importar' },
]

export default function MainLayout() {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.bar}>
          <Link to="/" className={styles.brand}>
            Frescura Hogar
          </Link>
          <nav className={styles.nav} aria-label="Principal">
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
      <ScrollRestoration />
    </>
  )
}
