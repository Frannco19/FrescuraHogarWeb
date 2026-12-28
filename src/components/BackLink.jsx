import { Link } from 'react-router'
import styles from './BackLink.module.css'

/** Enlace a la pantalla anterior, arriba del título. Es alto para poder tocarlo cómodo en el celular. */
export default function BackLink({ to, children }) {
  return (
    <Link to={to} className={styles.link}>
      <span aria-hidden="true">← </span>
      {children}
    </Link>
  )
}
