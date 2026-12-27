import { useId } from 'react'
import styles from './Section.module.css'

/** Parte de una página, con su título y una acción opcional a la derecha. */
export default function Section({ title, action, children }) {
  const titleId = useId()

  return (
    <section className={styles.section} aria-labelledby={titleId}>
      <div className={styles.header}>
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  )
}
