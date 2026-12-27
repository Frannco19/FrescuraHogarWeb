import styles from './Button.module.css'

/** Variantes: primary (acción principal) y light (sobre fondo de color). */
export default function Button({ variant = 'primary', type = 'button', ...props }) {
  return <button type={type} className={`${styles.button} ${styles[variant]}`} {...props} />
}
