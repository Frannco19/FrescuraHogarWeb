import styles from './Badge.module.css'

/** Etiqueta corta de estado, por ejemplo «Inactiva». */
export default function Badge({ children }) {
  return <span className={styles.badge}>{children}</span>
}
