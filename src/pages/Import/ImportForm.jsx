import { Link } from 'react-router'
import Button from '../../components/Button.jsx'
import Form from '../../components/Form.jsx'
import FormActions from '../../components/FormActions.jsx'
import FormField from '../../components/FormField.jsx'
import { FILE_EXTENSIONS, MAX_FILE_MB } from '../../config/import.js'
import { useForm } from '../../hooks/useForm.js'

function validate({ supplierId, file }) {
  const errors = {}
  if (!supplierId) errors.supplierId = 'Elegí un proveedor.'
  const fileError = validateFile(file)
  if (fileError) errors.file = fileError
  return errors
}

function validateFile(file) {
  if (!file) return 'Elegí el archivo con la lista.'
  if (!FILE_EXTENSIONS.some((extension) => file.name.toLowerCase().endsWith(extension))) {
    return 'Ese formato no se puede importar. Guardá la lista como .xlsx o .csv.'
  }
  if (file.size === 0) return 'El archivo está vacío.'
  if (file.size > MAX_FILE_MB * 1024 * 1024) return `El archivo supera los ${MAX_FILE_MB} MB.`
  return null
}

/** onChange avisa que cambió el proveedor o el archivo, y la vista previa anterior ya no sirve. */
export default function ImportForm({ suppliers, onPreview, onChange }) {
  const { changeValue, getFieldProps, formError, isSubmitting, handleSubmit } = useForm({
    initialValues: { supplierId: '', file: null },
    validate,
    onSubmit: ({ supplierId, file }) => onPreview(supplierId, file),
  })

  if (suppliers.length === 0) {
    return (
      <p>
        Todavía no hay proveedores activos. <Link to="/proveedores">Cargá uno</Link> para importar su lista.
      </p>
    )
  }

  function handleChange(name, value) {
    changeValue(name, value)
    onChange()
  }

  // Al abrir el selector se olvida el archivo anterior: si no, el navegador no avisa cuando
  // se vuelve a elegir el mismo archivo ya corregido.
  function handleFileClick(event) {
    event.target.value = ''
    handleChange('file', null)
  }

  return (
    <Form error={formError} onSubmit={handleSubmit}>
      <FormField
        label="Proveedor"
        as="select"
        {...getFieldProps('supplierId')}
        disabled={isSubmitting}
        onChange={(event) => handleChange('supplierId', event.target.value)}
      >
        <option value="">Elegí un proveedor</option>
        {suppliers.map(({ id, businessName }) => (
          <option key={id} value={id}>
            {businessName}
          </option>
        ))}
      </FormField>
      <FormField
        label={`Archivo (.xlsx o .csv, hasta ${MAX_FILE_MB} MB)`}
        type="file"
        name="file"
        accept={FILE_EXTENSIONS.join(',')}
        error={getFieldProps('file').error}
        disabled={isSubmitting}
        onClick={handleFileClick}
        onChange={(event) => handleChange('file', event.target.files[0] ?? null)}
      />
      <FormActions>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Leyendo la lista…' : 'Ver cambios'}
        </Button>
      </FormActions>
    </Form>
  )
}
