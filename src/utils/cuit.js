/** Quita guiones y espacios. El backend guarda el CUIT solo con números. */
export const normalizeCuit = (text) => text.replace(/[-\s]/g, '')

export const isValidCuit = (text) => /^\d{11}$/.test(normalizeCuit(text))

/** Pasa '30123456789' a '30-12345678-9'. */
export const formatCuit = (cuit) => cuit.replace(/^(\d{2})(\d{8})(\d)$/, '$1-$2-$3')
