import Badge from '../../components/Badge.jsx'
import Button from '../../components/Button.jsx'
import ConfirmDialog from '../../components/ConfirmDialog.jsx'
import DataTable from '../../components/DataTable.jsx'
import FetchState from '../../components/FetchState.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import RowActions from '../../components/RowActions.jsx'
import { ROLE_LABELS } from '../../config/roles.js'
import { useAbm } from '../../hooks/useAbm.js'
import { useAuth } from '../../hooks/useAuth.js'
import { useUsers } from '../../hooks/useUsers.js'
import { activateUser, deactivateUser } from '../../services/userService.js'
import UserForm from './UserForm.jsx'
import styles from './UsersPage.module.css'

const getColumns = (currentUserId) => [
  {
    header: 'Nombre',
    render: ({ id, username, isActive }) => (
      <>
        {username}
        {id === currentUserId && <Badge>Tu usuario</Badge>}
        {!isActive && <Badge>Inactivo</Badge>}
      </>
    ),
  },
  { header: 'Email', render: ({ email }) => <span className={styles.email}>{email}</span> },
  { header: 'Rol', render: ({ role }) => ROLE_LABELS[role] },
]

/** Primero los activos y, en cada grupo, por nombre. */
const sortUsers = (users) =>
  users.toSorted((a, b) => b.isActive - a.isActive || a.username.localeCompare(b.username, 'es'))

/** Quién puede entrar a la app. Los datos de un usuario no se editan: el backend no lo permite. */
export default function UsersPage() {
  const { user: currentUser } = useAuth()
  const { users, error, isLoading, reload } = useUsers()
  const abm = useAbm({
    label: 'el usuario',
    getName: (user) => user.username,
    activate: activateUser,
    deactivate: deactivateUser,
    reload,
  })

  // Nadie se puede desactivar a sí mismo: así siempre queda un administrador.
  const renderActions = (user) =>
    user.id !== currentUser.id && (
      <RowActions
        name={user.username}
        isActive={user.isActive}
        disabled={isLoading}
        onDeactivate={() => abm.openDeactivate(user)}
        onActivate={() => abm.handleActivate(user)}
      />
    )

  return (
    <>
      <PageHeader title="Usuarios">
        <Button onClick={abm.openCreate}>Nuevo usuario</Button>
      </PageHeader>

      <FetchState data={users} error={error} onRetry={reload}>
        {users && (
          <DataTable
            caption="Usuarios"
            columns={getColumns(currentUser.id)}
            rows={sortUsers(users)}
            renderActions={renderActions}
          />
        )}
      </FetchState>

      {abm.dialog?.type === 'form' && <UserForm onSaved={abm.handleSaved} onClose={abm.closeDialog} />}
      {abm.dialog?.type === 'deactivate' && (
        <ConfirmDialog
          title={`¿Desactivar a «${abm.dialog.item.username}»?`}
          confirmLabel="Desactivar"
          onConfirm={abm.handleDeactivate}
          onClose={abm.closeDialog}
        >
          <p>No va a poder ingresar, pero sus movimientos se conservan. Lo podés reactivar cuando quieras.</p>
          <p>Si ahora tiene la sesión abierta, puede seguir usando la app hasta que venza: 1 hora como máximo.</p>
        </ConfirmDialog>
      )}
    </>
  )
}
