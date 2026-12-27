import Button from '../../components/Button.jsx'
import Form from '../../components/Form.jsx'
import FormActions from '../../components/FormActions.jsx'
import FormField from '../../components/FormField.jsx'
import Modal from '../../components/Modal.jsx'
import { useForm } from '../../hooks/useForm.js'
import { createCategory, updateCategory } from '../../services/categoryService.js'
import { validateCategory } from '../../utils/validation.js'

/** Alta o edición: sin category es un alta. */
export default function CategoryForm({ category, onSaved, onClose }) {
  const { getFieldProps, formError, isSubmitting, handleSubmit } = useForm({
    initialValues: { name: category?.name ?? '', description: category?.description ?? '' },
    validate: validateCategory,
    onSubmit: async (values) => {
      const data = { name: values.name.trim(), description: values.description.trim() || null }
      const saved = category ? await updateCategory(category.id, data) : await createCategory(data)
      onSaved(saved)
    },
  })

  return (
    <Modal title={category ? 'Editar categoría' : 'Nueva categoría'} isBusy={isSubmitting} onClose={onClose}>
      <Form error={formError} onSubmit={handleSubmit}>
        <FormField label="Nombre" autoComplete="off" {...getFieldProps('name')} />
        <FormField label="Descripción (opcional)" as="textarea" {...getFieldProps('description')} />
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
