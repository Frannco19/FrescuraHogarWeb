import styles from './DetailList.module.css'

/** Datos de solo lectura. items: [{ label, value }]. */
export default function DetailList({ items }) {
  return (
    <dl className={styles.list}>
      {items.map(({ label, value }) => (
        <div key={label}>
          <dt className={styles.label}>{label}</dt>
          <dd className={styles.value}>{value ?? '—'}</dd>
        </div>
      ))}
    </dl>
  )
}
