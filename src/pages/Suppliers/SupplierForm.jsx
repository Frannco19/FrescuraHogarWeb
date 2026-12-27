import Button from '../../components/Button.jsx'
import Form from '../../components/Form.jsx'
import FormActions from '../../components/FormActions.jsx'
import FormField from '../../components/FormField.jsx'
import Modal from '../../components/Modal.jsx'
import { useForm } from '../../hooks/useForm.js'
import { createSupplier, updateSupplier } from '../../services/supplierService.js'
import { formatCuit, normalizeCuit } from '../../utils/cuit.js'
import { validateSupplier } from '../../utils/validation.js'

/** Alta o edición: sin supplier es un alta. */
export default function SupplierForm({ supplier, onSaved, onClose }) {
  const { getFieldProps, formError, isSubmitting, handleSubmit } = useForm({
    initialValues: {
      businessName: supplier?.businessName ?? '',
      cuit: supplier ? formatCuit(supplier.cuit) : '',
      email: supplier?.email ?? '',
      phone: supplier?.phone ?? '',
    },
    validate: validateSupplier,
    onSubmit: async (values) => {
      const data = {
        businessName: values.businessName.trim(),
        cuit: normalizeCuit(values.cuit),
        email: values.email.trim() || null,
        phone: values.phone.trim() || null,
      }
      onSaved(supplier ? await updateSupplier(supplier.id, data) : await createSupplier(data))
    },
  })

  return (
    <Modal title={supplier ? 'Editar proveedor' : 'Nuevo proveedor'} isBusy={isSubmitting} onClose={onClose}>
      <Form error={formError} onSubmit={handleSubmit}>
        <FormField label="Razón social" autoComplete="off" {...getFieldProps('businessName')} />
        <FormField
          label="CUIT"
          placeholder="30-12345678-9"
          autoComplete="off"
          inputMode="numeric"
          {...getFieldProps('cuit')}
        />
        <FormField label="Email (opcional)" type="email" autoComplete="off" {...getFieldProps('email')} />
        <FormField label="Teléfono (opcional)" type="tel" autoComplete="off" {...getFieldProps('phone')} />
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
