import { useState } from 'react'

/**
 * Estado de un formulario: valores, errores por campo, error general y envío.
 * validate devuelve { campo: 'mensaje' }. onSubmit recibe los valores y puede fallar con ApiError.
 */
export function useForm({ initialValues, validate, onSubmit }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  function changeValue(name, value) {
    setValues((current) => ({ ...current, [name]: value }))
    // El error se borra al corregir el campo.
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const handleChange = ({ target: { name, value } }) => changeValue(name, value)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget

    const validationErrors = validate(values)
    setErrors(validationErrors)
    setFormError('')

    const [firstInvalid] = Object.keys(validationErrors)
    if (firstInvalid) {
      form.elements[firstInvalid].focus()
      return
    }

    setIsSubmitting(true)
    try {
      await onSubmit(values)
    } catch (error) {
      setErrors(error.fieldErrors ?? {})
      setFormError(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  /** Props de un campo: <FormField label="Nombre" {...getFieldProps('name')} /> */
  const getFieldProps = (name) => ({ name, value: values[name], error: errors[name], onChange: handleChange })

  return { values, changeValue, getFieldProps, formError, isSubmitting, handleSubmit }
}
