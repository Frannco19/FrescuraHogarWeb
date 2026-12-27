import Checkbox from '../../components/Checkbox.jsx'
import FormField from '../../components/FormField.jsx'
import SearchField from '../../components/SearchField.jsx'
import { useAuth } from '../../hooks/useAuth.js'
import { useCategories } from '../../hooks/useCategories.js'
import styles from './ProductFilters.module.css'

export default function ProductFilters({ filters, onChange }) {
  const { isAdmin } = useAuth()
  const { categories } = useCategories({ includeInactive: filters.includeInactive })

  return (
    <div className={styles.filters}>
      <SearchField
        label="Buscar"
        placeholder="Nombre, código o código de barras"
        value={filters.search}
        onSearch={(search) => onChange({ search })}
      />
      <FormField
        label="Categoría"
        as="select"
        value={filters.categoryId}
        onChange={(event) => onChange({ categoryId: event.target.value })}
      >
        <option value="">Todas</option>
        {categories?.map(({ id, name }) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </FormField>
      {isAdmin && (
        <Checkbox
          label="Mostrar inactivos"
          checked={filters.includeInactive}
          onChange={(includeInactive) => onChange({ includeInactive })}
        />
      )}
    </div>
  )
}
