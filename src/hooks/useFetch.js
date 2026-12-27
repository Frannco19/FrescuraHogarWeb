import { useCallback, useEffect, useState } from 'react'
import { request } from '../services/httpClient.js'

/**
 * Lee datos del backend y los vuelve a pedir si cambia path.
 * Mientras carga conserva los datos anteriores, para que la pantalla no parpadee.
 */
export function useFetch(path) {
  const [reloadCount, setReloadCount] = useState(0)
  const [result, setResult] = useState({ requestId: null, data: null, error: null })

  // Identifica cada pedido: si el último resultado es de otro, todavía está cargando.
  const requestId = `${reloadCount} ${path}`

  useEffect(() => {
    const controller = new AbortController()

    // Si path cambió o la pantalla se cerró, la respuesta ya no interesa.
    const finish = (data, error) => {
      if (!controller.signal.aborted) setResult({ requestId, data, error })
    }

    request(path, { signal: controller.signal }).then(
      (data) => finish(data, null),
      (error) => finish(null, error),
    )
    return () => controller.abort()
  }, [path, requestId])

  const reload = useCallback(() => setReloadCount((count) => count + 1), [])
  const isLoading = result.requestId !== requestId

  return { data: result.data, error: isLoading ? null : result.error, isLoading, reload }
}
