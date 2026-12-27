import { useState } from 'react'
import Badge from '../../components/Badge.jsx'
import Button from '../../components/Button.jsx'
import Checkbox from '../../components/Checkbox.jsx'
import ConfirmDialog from '../../components/ConfirmDialog.jsx'
import DataTable from '../../components/DataTable.jsx'
import FetchState from '../../components/FetchState.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import { useAuth } from '../../hooks/useAuth.js'
import { useCategories } from '../../hooks/useCategories.js'
import { useToast } from '../../hooks/useToast.js'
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
  const showToast = useToast()
  const [includeInactive, setIncludeInactive] = useState(false)
  const { categories, error, isLoading, reload } = useCategories({ includeInactive })

  // Ventana abierta: { type: 'form' | 'deactivate', category }, o null si no hay ninguna.
  const [dialog, setDialog] = useState(null)
  const closeDialog = () => setDialog(null)

  function handleSaved(saved) {
    closeDialog()
    showToast(`Se guardó la categoría «${saved.name}».`)
    reload()
  }

  async function handleDeactivate() {
    const { id, name } = dialog.category
    await deactivateCategory(id)
    closeDialog()
    showToast(`Se desactivó la categoría «${name}».`)
    reload()
  }

  async function handleActivate({ id, name }) {
    try {
      await activateCategory(id)
      showToast(`Se reactivó la categoría «${name}».`)
      reload()
    } catch (failure) {
      showToast(failure.message, 'error')
    }
  }

  const renderActions = (category) => (
    <>
      <Button
        variant="secondary"
        aria-label={`Editar ${category.name}`}
        onClick={() => setDialog({ type: 'form', category })}
      >
        Editar
      </Button>
      {category.isActive ? (
        <Button
          variant="secondary"
          aria-label={`Desactivar ${category.name}`}
          onClick={() => setDialog({ type: 'deactivate', category })}
        >
          Desactivar
        </Button>
      ) : (
        <Button
          variant="secondary"
          disabled={isLoading}
          aria-label={`Reactivar ${category.name}`}
          onClick={() => handleActivate(category)}
        >
          Reactivar
        </Button>
      )}
    </>
  )

  return (
    <>
      <PageHeader title="Categorías">
        {isAdmin && <Button onClick={() => setDialog({ type: 'form' })}>Nueva categoría</Button>}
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

      {dialog?.type === 'form' && (
        <CategoryForm category={dialog.category} onSaved={handleSaved} onClose={closeDialog} />
      )}
      {dialog?.type === 'deactivate' && (
        <ConfirmDialog
          title={`¿Desactivar «${dialog.category.name}»?`}
          confirmLabel="Desactivar"
          onConfirm={handleDeactivate}
          onClose={closeDialog}
        >
          <p>Deja de aparecer en los listados, pero no se borra. La podés reactivar cuando quieras.</p>
        </ConfirmDialog>
      )}
    </>
  )
}
