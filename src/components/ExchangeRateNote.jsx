import { formatDateTime, formatPesos } from '../utils/format.js'
import Alert from './Alert.jsx'

/** Cotización del dólar y su fecha. Avisa si es vieja porque el servicio no responde. */
export default function ExchangeRateNote({ exchangeRate: { rate, date, isStale } }) {
  return (
    <>
      <p>
        Dólar oficial: <strong>{formatPesos(rate)}</strong>, actualizado el {formatDateTime(date)}.
      </p>
      {isStale && (
        <Alert type="warning">El servicio de cotización no responde. Esta es la última cotización conocida.</Alert>
      )}
    </>
  )
}
