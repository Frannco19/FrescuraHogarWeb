import styles from './DataTable.module.css'

/**
 * Listado: tabla en pantallas amplias y cards en celular, con el mismo HTML.
 * columns: [{ header, render(row) }]. La primera columna es el título de la card.
 * renderActions(row) es opcional.
 *
 * Los role repiten los de una tabla porque, al mostrarla como cards con CSS,
 * algunos navegadores dejan de informarla como tabla a los lectores de pantalla.
 */
export default function DataTable({ caption, columns, rows, renderActions }) {
  return (
    <table role="table" className={styles.table}>
      <caption className={styles.caption}>{caption}</caption>
      <thead role="rowgroup" className={styles.head}>
        <tr role="row">
          {columns.map(({ header }) => (
            <th key={header} role="columnheader" scope="col">
              {header}
            </th>
          ))}
          {renderActions && (
            <th role="columnheader" scope="col" className={styles.actionsHeader}>
              Acciones
            </th>
          )}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map((row) => (
          <tr key={row.id} role="row">
            {columns.map(({ header, render }) => (
              <td key={header} role="cell" data-label={header}>
                <div>{render(row) ?? '—'}</div>
              </td>
            ))}
            {renderActions && (
              <td role="cell" className={styles.actionsCell}>
                <div className={styles.actions}>{renderActions(row)}</div>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
