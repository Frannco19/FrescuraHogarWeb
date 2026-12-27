import FormField from '../../components/FormField.jsx'
import { PRICE_TYPES } from '../../config/pricing.js'
import { ALL_CHANGES, getSupplierFilter } from '../../utils/priceHistory.js'
import styles from './PriceHistoryFilters.module.css'

export default function PriceHistoryFilters({ filters, supplierNames, onChange }) {
  const getProps = (name) => ({
    value: filters[name],
    onChange: (event) => onChange({ [name]: event.target.value }),
  })
  const isRangeInverted = Boolean(filters.from && filters.to && filters.from > filters.to)

  return (
    <div className={styles.filters}>
      <div className={styles.change}>
        <FormField label="Qué cambió" as="select" {...getProps('change')}>
          <option value={ALL_CHANGES}>Todo</option>
          <option value={PRICE_TYPES.sale}>Precio de venta</option>
          <option value={PRICE_TYPES.cost}>Costos de todos los proveedores</option>
          {supplierNames.map((name) => (
            <option key={name} value={getSupplierFilter(name)}>
              Costo de {name}
            </option>
          ))}
        </FormField>
      </div>
      <FormField label="Desde" type="date" {...getProps('from')} />
      <FormField
        label="Hasta"
        type="date"
        error={isRangeInverted ? 'Tiene que ser igual o posterior a «Desde».' : undefined}
        {...getProps('to')}
      />
    </div>
  )
}
