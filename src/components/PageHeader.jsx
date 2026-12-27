import styles from './PageHeader.module.css'

/** Título de la página y de la pestaña, con sus acciones a la derecha. */
export default function PageHeader({ title, children }) {
  return (
    <div className={styles.header}>
      <title>{`${title} | Frescura Hogar`}</title>
      <h1 className={styles.title}>{title}</h1>
      {children}
    </div>
  )
}
