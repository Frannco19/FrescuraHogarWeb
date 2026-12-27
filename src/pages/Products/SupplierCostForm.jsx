import Alert from '../../components/Alert.jsx'
import Button from '../../components/Button.jsx'
import Form from '../../components/Form.jsx'
import FormActions from '../../components/FormActions.jsx'
import FormField from '../../components/FormField.jsx'
import Modal from '../../components/Modal.jsx'
import { CURRENCIES } from '../../config/pricing.js'
import { useForm } from '../../hooks/useForm.js'
import { useSuppliers } from '../../hooks/useSuppliers.js'
import { setSupplierCost } from '../../services/priceService.js'
import { parseDecimal, toDecimalText } from '../../utils/decimal.js'
import { validateSupplierCost } from '../../utils/validation.js'

/** Agrega un proveedor al producto o, si se indica supplierCost, cambia su costo. */
export default function SupplierCostForm({ prices, supplierCost, onSaved, onClose }) {
  const { getFieldProps, formError, isSubmitting, handleSubmit } = useForm({
    initialValues: {
      supplierId: String(supplierCost?.supplierId ?? ''),
      supplierCode: supplierCost?.supplierCode ?? '',
      cost: supplierCost ? toDecimalText(supplierCost.cost) : '',
      currency: supplierCost?.currency ?? CURRENCIES.pesos,
      reason: '',
    },
    validate: validateSupplierCost,
    onSubmit: async ({ supplierId, supplierCode, cost, currency, reason }) =>
      onSaved(
        await setSupplierCost(prices.productId, supplierId, {
          supplierCode: supplierCode.trim(),
          cost: parseDecimal(cost),
          currency,
          reason: reason.trim() || null,
        }),
        Number(supplierId),
      ),
  })

  return (
    <Modal
      title={supplierCost ? `Costo de ${supplierCost.businessName}` : 'Agregar proveedor'}
      isBusy={isSubmitting}
      onClose={onClose}
    >
      <Form error={formError} onSubmit={handleSubmit}>
        {!supplierCost && <SupplierField usedSuppliers={prices.suppliers} {...getFieldProps('supplierId')} />}
        <FormField label="Código del proveedor" autoComplete="off" {...getFieldProps('supplierCode')} />
        <FormField label="Costo" autoComplete="off" inputMode="decimal" {...getFieldProps('cost')} />
        <FormField label="Moneda" as="select" {...getFieldProps('currency')}>
          <option value={CURRENCIES.pesos}>Pesos</option>
          <option value={CURRENCIES.dollars}>Dólares</option>
        </FormField>
        <FormField label="Motivo (opcional)" autoComplete="off" {...getFieldProps('reason')} />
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

/** Proveedores activos que el producto todavía no tiene. */
function SupplierField({ usedSuppliers, ...fieldProps }) {
  const { suppliers, error } = useSuppliers()
  const available = suppliers?.filter(({ id }) => !usedSuppliers.some(({ supplierId }) => supplierId === id))

  return (
    <>
      {error && <Alert type="error">{error.message}</Alert>}
      {available?.length === 0 && <Alert>No quedan proveedores activos para agregar. Cargá uno en Proveedores.</Alert>}
      <FormField label="Proveedor" as="select" {...fieldProps}>
        <option value="">{available || error ? 'Elegí un proveedor' : 'Cargando…'}</option>
        {available?.map(({ id, businessName }) => (
          <option key={id} value={id}>
            {businessName}
          </option>
        ))}
      </FormField>
    </>
  )
}
