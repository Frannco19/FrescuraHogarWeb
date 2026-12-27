import { useState } from 'react'
import Badge from '../../components/Badge.jsx'
import Button from '../../components/Button.jsx'
import Checkbox from '../../components/Checkbox.jsx'
import ConfirmDialog from '../../components/ConfirmDialog.jsx'
import DataTable from '../../components/DataTable.jsx'
import FetchState from '../../components/FetchState.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import RowActions from '../../components/RowActions.jsx'
import { useAbm } from '../../hooks/useAbm.js'
import { useAuth } from '../../hooks/useAuth.js'
import { useCategories } from '../../hooks/useCategories.js'
import { activateCategory, deactivateCategory } from '../../services/categoryService.js'
import CategoryForm from './CategoryForm.jsx'

const columns = [
  {
    header: 'Nombre',
    render: ({ name, isActive }) => (
      <>
        {name}
        {!isActive && <Badge>Inactiva</Badge>}
      </>
    ),
  },
  { header: 'Descripción', render: ({ description }) => description },
]

export default function CategoriesPage() {
  const { isAdmin } = useAuth()
  const [includeInactive, setIncludeInactive] = useState(false)
  const { categories, error, isLoading, reload } = useCategories({ includeInactive })
  const abm = useAbm({ label: 'la categoría', activate: activateCategory, deactivate: deactivateCategory, reload })

  const renderActions = (category) => (
    <RowActions
      name={category.name}
      isActive={category.isActive}
      disabled={isLoading}
      onEdit={() => abm.openEdit(category)}
      onDeactivate={() => abm.openDeactivate(category)}
      onActivate={() => abm.handleActivate(category)}
    />
  )

  return (
    <>
      <PageHeader title="Categorías">
        {isAdmin && <Button onClick={abm.openCreate}>Nueva categoría</Button>}
      </PageHeader>

      {isAdmin && <Checkbox label="Mostrar inactivas" checked={includeInactive} onChange={setIncludeInactive} />}

      <FetchState data={categories} error={error} onRetry={reload}>
        {categories?.length > 0 ? (
          <DataTable
            caption="Categorías"
            columns={columns}
            rows={categories}
            renderActions={isAdmin ? renderActions : undefined}
          />
        ) : (
          <p>Todavía no hay categorías para mostrar.</p>
        )}
      </FetchState>

      {abm.dialog?.type === 'form' && (
        <CategoryForm category={abm.dialog.item} onSaved={abm.handleSaved} onClose={abm.closeDialog} />
      )}
      {abm.dialog?.type === 'deactivate' && (
        <ConfirmDialog
          title={`¿Desactivar «${abm.dialog.item.name}»?`}
          confirmLabel="Desactivar"
          onConfirm={abm.handleDeactivate}
          onClose={abm.closeDialog}
        >
          <p>Deja de aparecer en los listados, pero no se borra. La podés reactivar cuando quieras.</p>
        </ConfirmDialog>
      )}
    </>
  )
}
