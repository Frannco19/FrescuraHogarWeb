import styles from './MessagePage.module.css'

/** Página centrada, sin menú: para el ingreso, los errores y las direcciones inexistentes. */
export default function MessagePage({ title, children }) {
  return (
    <main className={styles.page}>
      <title>{`${title} | Frescura Hogar`}</title>
      <h1>{title}</h1>
      {children}
    </main>
  )
}
