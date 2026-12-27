import styles from './Badge.module.css'

/** Etiqueta corta de estado, por ejemplo «Inactiva». Con tone="warning" resalta algo por atender. */
export default function Badge({ tone = 'neutral', children }) {
  return <span className={`${styles.badge} ${styles[tone]}`}>{children}</span>
}
