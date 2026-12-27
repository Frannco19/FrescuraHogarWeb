import styles from './FileHelp.module.css'

/** Qué columnas necesita el archivo. Empieza cerrada para no tapar el formulario. */
export default function FileHelp() {
  return (
    <details className={styles.help}>
      <summary>Cómo tiene que ser el archivo</summary>
      <p>La primera hoja necesita una fila de títulos. El orden de las columnas no importa y las demás se ignoran.</p>
      <ul>
        <li>
          <strong>Código</strong>: el que usa el proveedor. Obligatoria.
        </li>
        <li>
          <strong>Costo</strong> (o <strong>Precio</strong>): por ejemplo 1.234,56. Obligatoria.
        </li>
        <li>
          <strong>Moneda</strong>: ARS o USD. Sin esta columna, los costos se toman en pesos.
        </li>
        <li>
          <strong>Código interno</strong>: el de tu producto. Solo hace falta la primera vez, para vincularlo con el
          código del proveedor.
        </li>
      </ul>
      <p>
        La importación no crea productos: actualiza los que ya cargaste. Los códigos que no conoce se omiten.
      </p>
    </details>
  )
}
