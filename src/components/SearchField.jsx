import { useEffect, useRef, useState } from 'react'
import FormField from './FormField.jsx'

const DELAY_MS = 400

/** Campo de búsqueda: avisa cuando la persona deja de escribir, y no en cada tecla. */
export default function SearchField({ value, onSearch, ...fieldProps }) {
  const [text, setText] = useState(value)
  const [lastValue, setLastValue] = useState(value)
  const timer = useRef(null)

  // La búsqueda sale más tarde: tiene que usar los filtros de ese momento, no los de la tecla.
  const latestOnSearch = useRef(onSearch)
  useEffect(() => {
    latestOnSearch.current = onSearch
  })

  // El valor también puede cambiar desde afuera, por ejemplo al limpiar los filtros.
  if (value !== lastValue) {
    setLastValue(value)
    setText(value)
  }

  // Un valor nuevo, o salir de la pantalla, cancela la búsqueda pendiente.
  useEffect(() => () => clearTimeout(timer.current), [value])

  function handleChange(event) {
    const newText = event.target.value
    setText(newText)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => latestOnSearch.current(newText), DELAY_MS)
  }

  return <FormField type="search" autoComplete="off" {...fieldProps} value={text} onChange={handleChange} />
}
