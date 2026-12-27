import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'
import Button from '../components/Button.jsx'
import { ROLE_LABELS, ROLES } from '../config/roles.js'
import { useAuth } from '../hooks/useAuth.js'
import styles from './MainLayout.module.css'

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/productos', label: 'Productos' },
  { to: '/categorias', label: 'Categorías' },
  { to: '/proveedores', label: 'Proveedores' },
  { to: '/importar', label: 'Importar', role: ROLES.admin },
]

export default function MainLayout() {
  const { user, role, logout } = useAuth()
  const visibleLinks = links.filter((link) => !link.role || link.role === role)

  return (
    <>
      <header className={styles.header}>
        <div className={styles.bar}>
          <div className={styles.top}>
            <Link to="/" className={styles.brand}>
              Frescura Hogar
            </Link>
            <div className={styles.user}>
              <span className={styles.userName}>
                {user.username}
                <small className={styles.role}>{ROLE_LABELS[role]}</small>
              </span>
              <Button variant="light" onClick={logout}>
                Salir
              </Button>
            </div>
          </div>
          <nav className={styles.nav} aria-label="Principal">
            {visibleLinks.map(({ to, label }) => (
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
