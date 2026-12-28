import { useState } from 'react'
import Button from '../../components/Button.jsx'
import Checkbox from '../../components/Checkbox.jsx'
import Form from '../../components/Form.jsx'
import FormActions from '../../components/FormActions.jsx'
import FormField from '../../components/FormField.jsx'
import Modal from '../../components/Modal.jsx'
import { ROLE_LABELS, ROLES } from '../../config/roles.js'
import { useForm } from '../../hooks/useForm.js'
import { createUser } from '../../services/userService.js'
import { validateUser } from '../../utils/validation.js'

const ROLE_DESCRIPTIONS = {
  [ROLES.employee]: 'Consulta productos y precios, y registra el stock.',
  [ROLES.admin]: 'Hace todo: cambia precios, importa listas y maneja los usuarios.',
}

export default function UserForm({ onSaved, onClose }) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)
  const { values, getFieldProps, formError, isSubmitting, handleSubmit } = useForm({
    initialValues: { username: '', email: '', password: '', role: ROLES.employee },
    validate: validateUser,
    onSubmit: async ({ username, email, password, role }) =>
      onSaved(await createUser({ username: username.trim(), email: email.trim(), password, role })),
  })

  return (
    <Modal title="Nuevo usuario" isBusy={isSubmitting} onClose={onClose}>
      <Form error={formError} onSubmit={handleSubmit}>
        <FormField label="Nombre" autoComplete="off" {...getFieldProps('username')} />
        <FormField label="Email" type="email" autoComplete="off" {...getFieldProps('email')} />
        <FormField
          label="Contraseña (8 caracteres o más)"
          type={isPasswordVisible ? 'text' : 'password'}
          autoComplete="new-password"
          {...getFieldProps('password')}
        />
        <Checkbox label="Mostrar contraseña" checked={isPasswordVisible} onChange={setIsPasswordVisible} />
        <FormField label="Rol" as="select" {...getFieldProps('role')}>
          {[ROLES.employee, ROLES.admin].map((role) => (
            <option key={role} value={role}>
              {ROLE_LABELS[role]}
            </option>
          ))}
        </FormField>
        <p>{ROLE_DESCRIPTIONS[values.role]}</p>
        <p>Anotá la contraseña antes de guardar: después no se puede ver ni cambiar desde la app.</p>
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
