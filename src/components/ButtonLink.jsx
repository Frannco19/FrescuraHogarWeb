import { Link } from 'react-router'
import styles from './Button.module.css'

/** Enlace a otra pantalla con aspecto de botón. Usa las mismas variantes que Button. */
export default function ButtonLink({ variant = 'primary', ...props }) {
  return <Link className={`${styles.button} ${styles.link} ${styles[variant]}`} {...props} />
}
