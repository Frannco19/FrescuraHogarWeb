import Alert from '../../components/Alert.jsx'
import Button from '../../components/Button.jsx'
import Form from '../../components/Form.jsx'
import FormActions from '../../components/FormActions.jsx'
import FormField from '../../components/FormField.jsx'
import Modal from '../../components/Modal.jsx'
import { STRATEGIES } from '../../config/pricing.js'
import { useForm } from '../../hooks/useForm.js'
import { setSalePrice } from '../../services/priceService.js'
import { parseDecimal, toDecimalText } from '../../utils/decimal.js'
import { formatPesos } from '../../utils/format.js'
import { estimateSalePrice } from '../../utils/pricing.js'
import { validateSalePrice } from '../../utils/validation.js'

const VALUE_LABELS = {
  [STRATEGIES.manual]: 'Precio de venta en pesos',
  [STRATEGIES.percentage]: 'Porcentaje que se suma al costo',
  [STRATEGIES.fixedAmount]: 'Pesos que se suman al costo',
}

/** Texto inicial del valor: con precio manual, el precio actual. */
function getInitialValue({ pricingStrategy, strategyValue, salePrice }) {
  if (pricingStrategy !== STRATEGIES.manual) return toDecimalText(strategyValue)
  return salePrice > 0 ? toDecimalText(salePrice) : ''
}

export default function SalePriceForm({ prices, onSaved, onClose }) {
  const preferred = prices.suppliers.find(({ isPreferred }) => isPreferred)
  const { values, changeValue, getFieldProps, formError, isSubmitting, handleSubmit } = useForm({
    initialValues: { strategy: prices.pricingStrategy, value: getInitialValue(prices), reason: '' },
    validate: (current) => validateSalePrice(current, { hasPreferred: Boolean(preferred) }),
    onSubmit: async ({ strategy, value, reason }) =>
      onSaved(
        await setSalePrice(prices.productId, { strategy, value: parseDecimal(value), reason: reason.trim() || null }),
      ),
  })

  function handleStrategyChange({ target: { value: strategy } }) {
    changeValue('strategy', strategy)
    // Un porcentaje no sirve como precio, ni al revés: cada forma empieza con su propio valor.
    changeValue('value', strategy === prices.pricingStrategy ? getInitialValue(prices) : '')
  }

  return (
    <Modal title="Precio de venta" isBusy={isSubmitting} onClose={onClose}>
      <Form error={formError} onSubmit={handleSubmit}>
        <FormField
          label="Cómo se define"
          as="select"
          {...getFieldProps('strategy')}
          onChange={handleStrategyChange}
        >
          <option value={STRATEGIES.manual}>Precio manual</option>
          <option value={STRATEGIES.percentage}>Costo más un porcentaje</option>
          <option value={STRATEGIES.fixedAmount}>Costo más un monto fijo</option>
        </FormField>
        <FormField
          label={VALUE_LABELS[values.strategy]}
          autoComplete="off"
          inputMode="decimal"
          {...getFieldProps('value')}
        />
        <Estimate values={values} preferred={preferred} exchangeRate={prices.exchangeRate} />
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

/** Precio estimado sobre el costo preferido. Con precio manual no hace falta. */
function Estimate({ values, preferred, exchangeRate }) {
  if (values.strategy === STRATEGIES.manual || !preferred) return null
  if (validateSalePrice(values, { hasPreferred: true }).value) return null

  const estimate = estimateSalePrice({
    strategy: values.strategy,
    value: parseDecimal(values.value),
    preferred,
    exchangeRate,
  })
  return (
    <Alert>
      {estimate === null
        ? 'No se puede estimar el precio sin la cotización del dólar.'
        : `Precio estimado con el costo de ${preferred.businessName}: ${formatPesos(estimate)}`}
    </Alert>
  )
}
