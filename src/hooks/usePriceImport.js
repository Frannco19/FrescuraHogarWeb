import { useState } from 'react'
import { importPrices } from '../services/importService.js'

const FILE_READ_ERROR = 'No se pudo leer el archivo. Si lo modificaste después de elegirlo, volvé a elegirlo.'

/** Importación en dos etapas: preview muestra los cambios y apply los guarda. */
export function usePriceImport() {
  const [list, setList] = useState(null)
  const [result, setResult] = useState(null)

  async function preview(supplierId, file) {
    const previewedList = { supplierId, file: await copyFile(file) }
    setResult(await importPrices({ ...previewedList, confirm: false }))
    setList(previewedList)
  }

  /** Devuelve el resultado. Si applied es false, no se guardó nada porque hay filas con errores. */
  async function apply() {
    const newResult = await importPrices({ ...list, confirm: true })
    setResult(newResult)
    return newResult
  }

  function clear() {
    setList(null)
    setResult(null)
  }

  return { result, preview, apply, clear }
}

/** Copia el archivo en memoria, para aplicar lo mismo que se vio aunque después cambie en el disco. */
async function copyFile(file) {
  try {
    return new File([await file.arrayBuffer()], file.name)
  } catch {
    throw new Error(FILE_READ_ERROR)
  }
}
