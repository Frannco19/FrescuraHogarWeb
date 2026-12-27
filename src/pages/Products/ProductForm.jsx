import Alert from '../../components/Alert.jsx'
import Button from '../../components/Button.jsx'
import Form from '../../components/Form.jsx'
import FormActions from '../../components/FormActions.jsx'
import FormField from '../../components/FormField.jsx'
import Modal from '../../components/Modal.jsx'
import { useCategories } from '../../hooks/useCategories.js'
import { useForm } from '../../hooks/useForm.js'
import { createProduct, updateProduct } from '../../services/productService.js'
import { parseDecimal, toDecimalText } from '../../utils/decimal.js'
import { validateProduct } from '../../utils/validation.js'

/** Alta o edición: sin product es un alta. El stock y el precio tienen sus propias pantallas. */
export default function ProductForm({ product, onSaved, onClose }) {
  const { categories, error: categoriesError } = useCategories()
  const { getFieldProps, formError, isSubmitting, handleSubmit } = useForm({
    initialValues: {
      name: product?.name ?? '',
      internalCode: product?.internalCode ?? '',
      barcode: product?.barcode ?? '',
      categoryId: String(product?.categoryId ?? ''),
      unitOfMeasure: product?.unitOfMeasure ?? 'unidad',
      minimumStock: toDecimalText(product?.minimumStock ?? 0),
    },
    validate: validateProduct,
    onSubmit: async (values) => {
      const data = {
        name: values.name.trim(),
        internalCode: values.internalCode.trim(),
        barcode: values.barcode.trim() || null,
        categoryId: Number(values.categoryId),
        unitOfMeasure: values.unitOfMeasure.trim(),
        minimumStock: parseDecimal(values.minimumStock),
      }
      onSaved(product ? await updateProduct(product.id, data) : await createProduct(data))
    },
  })

  // El producto puede conservar su categoría aunque hoy esté inactiva.
  const hasInactiveCategory = product && categories?.every(({ id }) => id !== product.categoryId)

  return (
    <Modal title={product ? 'Editar producto' : 'Nuevo producto'} isBusy={isSubmitting} onClose={onClose}>
      <Form error={formError || categoriesError?.message} onSubmit={handleSubmit}>
        {!product && categories?.length === 0 && (
          <Alert>Todavía no hay categorías activas. Creá una antes de cargar el producto.</Alert>
        )}
        <FormField label="Nombre" autoComplete="off" {...getFieldProps('name')} />
        <FormField label="Código interno" autoComplete="off" {...getFieldProps('internalCode')} />
        <FormField
          label="Código de barras (opcional)"
          autoComplete="off"
          inputMode="numeric"
          {...getFieldProps('barcode')}
        />
        <FormField label="Categoría" as="select" {...getFieldProps('categoryId')}>
          <option value="">{categories || categoriesError ? 'Elegí una categoría' : 'Cargando…'}</option>
          {hasInactiveCategory && <option value={product.categoryId}>{product.categoryName} (inactiva)</option>}
          {categories?.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </FormField>
        <FormField
          label="Unidad de medida"
          placeholder="unidad, kg, litro…"
          autoComplete="off"
          {...getFieldProps('unitOfMeasure')}
        />
        <FormField
          label="Stock mínimo"
          autoComplete="off"
          inputMode="decimal"
          {...getFieldProps('minimumStock')}
        />
        <p>El precio y los proveedores se cargan con el botón «Precios» del listado, y la mercadería, con «Stock».</p>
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
