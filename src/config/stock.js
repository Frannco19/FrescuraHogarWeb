// Tipos de movimiento que devuelve el backend. La cantidad siempre es positiva: el signo sale del tipo.
export const MOVEMENT_TYPES = {
  Entry: { label: 'Entrada', sign: 1 },
  Exit: { label: 'Salida', sign: -1 },
  PositiveAdjustment: { label: 'Ajuste a favor', sign: 1 },
  NegativeAdjustment: { label: 'Ajuste en contra', sign: -1 },
}

/** Lo que puede registrar una persona. En un ajuste, el backend calcula la diferencia. */
export const STOCK_ACTIONS = {
  entry: 'entry',
  exit: 'exit',
  adjustment: 'adjustment',
}

export const MAX_QUANTITY = 1_000_000
