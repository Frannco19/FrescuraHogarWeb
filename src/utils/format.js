const pesos = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' })
const quantity = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 3 })

export const formatPesos = (value) => pesos.format(value)

export const formatQuantity = (value) => quantity.format(value)
