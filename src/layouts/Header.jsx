import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import Button from '../components/Button.jsx'
import { ROLE_LABELS, ROLES } from '../config/roles.js'
import { useAuth } from '../hooks/useAuth.js'
import styles from './Header.module.css'

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/productos', label: 'Productos' },
  { to: '/stock', label: 'Stock' },
  { to: '/categorias', label: 'Categorías' },
  { to: '/proveedores', label: 'Proveedores' },
  { to: '/importar', label: 'Importar', role: ROLES.admin },
  { to: '/usuarios', label: 'Usuarios', role: ROLES.admin },
]

/** En celular el menú se abre con un botón. En pantallas amplias está siempre a la vista. */
export default function Header() {
  const { user, role, logout } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const visibleLinks = links.filter((link) => !link.role || link.role === role)

  const closeMenu = () => setIsMenuOpen(false)

  function handleKeyDown(event) {
    if (event.key === 'Escape') closeMenu()
  }

  return (
    <header className={styles.header} onKeyDown={handleKeyDown}>
      <div className={styles.bar}>
        <Link to="/" className={styles.brand} onClick={closeMenu}>
          Frescura Hogar
        </Link>
        <div className={styles.toggle}>
          <Button
            variant="light"
            aria-expanded={isMenuOpen}
            aria-controls="menu-principal"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          >
            {isMenuOpen ? 'Cerrar' : 'Menú'}
          </Button>
        </div>
        <div id="menu-principal" className={isMenuOpen ? `${styles.menu} ${styles.open}` : styles.menu}>
          <nav className={styles.nav} aria-label="Principal">
            {visibleLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={closeMenu}
                className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}
              >
                {label}
              </NavLink>
            ))}
          </nav>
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
      </div>
    </header>
  )
}
