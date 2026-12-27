// Límites y valores que usa el backend para importar listas.
export const FILE_EXTENSIONS = ['.xlsx', '.csv']
export const MAX_FILE_MB = 5

export const ROW_STATUSES = {
  updated: 'Updated',
  new: 'New',
  unchanged: 'Unchanged',
  skipped: 'Skipped',
  error: 'Error',
}

/** Desde esta variación del costo, en porcentaje, conviene revisar la fila: puede ser un error de la lista. */
export const BIG_CHANGE_PERCENT = 50
