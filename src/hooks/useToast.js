import { useContext } from 'react'
import { ToastContext } from '../context/ToastContext.jsx'

/** Devuelve showToast(mensaje, tipo), con tipo 'success' o 'error'. */
export function useToast() {
  const showToast = useContext(ToastContext)
  if (!showToast) throw new Error('useToast se tiene que usar dentro de ToastProvider.')
  return showToast
}
