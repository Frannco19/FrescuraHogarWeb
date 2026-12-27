import Alert from '../../components/Alert.jsx'
import Button from '../../components/Button.jsx'
import Form from '../../components/Form.jsx'
import FormActions from '../../components/FormActions.jsx'
import FormField from '../../components/FormField.jsx'
import Modal from '../../components/Modal.jsx'
import { STOCK_ACTIONS } from '../../config/stock.js'
import { useForm } from '../../hooks/useForm.js'
import { useSuppliers } from '../../hooks/useSuppliers.js'
import { useToast } from '../../hooks/useToast.js'
import { registerAdjustment, registerEntry, registerExit } from '../../services/stockService.js'
import { parseDecimal } from '../../utils/decimal.js'
import { formatStock } from '../../utils/format.js'
import { getStockAfter } from '../../utils/stock.js'
import { validateStockMovement } from '../../utils/validation.js'

const TEXTS = {
  [STOCK_ACTIONS.entry]: {
    title: 'Registrar entrada',
    quantity: 'Cantidad que entra',
    reasonExample: 'Compra, devolución…',
    done: 'Se registró la entrada',
  },
  [STOCK_ACTIONS.exit]: {
    title: 'Registrar salida',
    quantity: 'Cantidad que sale',
    reasonExample: 'Venta, uso interno…',
    done: 'Se registró la salida',
  },
  [STOCK_ACTIONS.adjustment]: {
    title: 'Ajustar stock',
    quantity: 'Stock contado',
    reasonExample: 'Recuento, rotura, vencimiento…',
    done: 'Se ajustó el stock',
  },
}

function save(action, productId, { quantity, supplierId, reason }) {
  const amount = parseDecimal(quantity)
  const trimmedReason = reason.trim() || null

  if (action === STOCK_ACTIONS.adjustment) {
    return registerAdjustment(productId, { countedStock: amount, reason: trimmedReason })
  }
  if (action === STOCK_ACTIONS.exit) {
    return registerExit(productId, { quantity: amount, reason: trimmedReason })
  }
  return registerEntry(productId, {
    quantity: amount,
    supplierId: supplierId ? Number(supplierId) : null,
    reason: trimmedReason,
  })
}

/** Entrada, salida o ajuste de un producto, según action. */
export default function StockMovementForm({ product, action, onSaved, onClose }) {
  const showToast = useToast()
  const { id, name, currentStock, unitOfMeasure } = product
  const texts = TEXTS[action]
  const isAdjustment = action === STOCK_ACTIONS.adjustment

  const { values, getFieldProps, formError, isSubmitting, handleSubmit } = useForm({
    initialValues: { quantity: '', supplierId: '', reason: '' },
    validate: (current) => validateStockMovement(current, { isAdjustment }),
    onSubmit: async (current) => {
      const change = await save(action, id, current)
      const warning = change.hasLowStock ? ' Hay que reponer.' : ''
      showToast(`${texts.done} de «${name}». Stock: ${formatStock(change.currentStock, unitOfMeasure)}.${warning}`)
      onSaved()
    },
  })

  const stockAfter = getStockAfter(action, currentStock, values.quantity)

  return (
    <Modal title={texts.title} isBusy={isSubmitting} onClose={onClose}>
      <p>
        {name}. Stock actual: <strong>{formatStock(currentStock, unitOfMeasure)}</strong>
      </p>
      {isAdjustment && <p>Ingresá lo que contaste en el estante, no la diferencia.</p>}
      <Form error={formError} onSubmit={handleSubmit}>
        <FormField
          label={`${texts.quantity} (${unitOfMeasure})`}
          autoComplete="off"
          inputMode="decimal"
          {...getFieldProps('quantity')}
        />
        {action === STOCK_ACTIONS.entry && <SupplierField {...getFieldProps('supplierId')} />}
        <FormField
          label={isAdjustment ? 'Motivo' : 'Motivo (opcional)'}
          placeholder={texts.reasonExample}
          autoComplete="off"
          {...getFieldProps('reason')}
        />
        {stockAfter !== null && (
          <p role="status">
            {stockAfter < 0
              ? 'La cantidad supera el stock actual.'
              : `El stock va a quedar en ${formatStock(stockAfter, unitOfMeasure)}.`}
          </p>
        )}
        <FormActions>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Guardando…' : 'Guardar'}
          </Button>
          <Button variant="secondary" disabled={isSubmitting} onClick={onClose}>
            Cancelar
          </Button>
        </FormActions>
      </Form>
    </Modal>
  )
}

function SupplierField(fieldProps) {
  const { suppliers, error } = useSuppliers()

  return (
    <>
      {error && <Alert type="error">{error.message}</Alert>}
      <FormField label="Proveedor (opcional)" as="select" {...fieldProps}>
        <option value="">Sin indicar</option>
        {suppliers?.map(({ id, businessName }) => (
          <option key={id} value={id}>
            {businessName}
          </option>
        ))}
      </FormField>
    </>
  )
}
