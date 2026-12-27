import styles from './PlaceholderPage.module.css'

/** Página provisoria: se reemplaza en el paso que construye cada módulo. */
export default function PlaceholderPage({ title, step, children }) {
  return (
    <section className={styles.card}>
      <title>{`${title} | Frescura Hogar`}</title>
      <h1>{title}</h1>
      <p className={styles.note}>Esta pantalla se construye en el Paso {step}.</p>
      {children}
    </section>
  )
}
