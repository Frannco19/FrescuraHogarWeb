import { useState } from 'react'
import Badge from '../../components/Badge.jsx'
import Button from '../../components/Button.jsx'
import Checkbox from '../../components/Checkbox.jsx'
import ConfirmDialog from '../../components/ConfirmDialog.jsx'
import DataTable from '../../components/DataTable.jsx'
import FetchState from '../../components/FetchState.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import RowActions from '../../components/RowActions.jsx'
import SearchField from '../../components/SearchField.jsx'
import { useAbm } from '../../hooks/useAbm.js'
import { useAuth } from '../../hooks/useAuth.js'
import { useSuppliers } from '../../hooks/useSuppliers.js'
import { activateSupplier, deactivateSupplier } from '../../services/supplierService.js'
import { formatCuit, normalizeCuit } from '../../utils/cuit.js'
import { includesText } from '../../utils/search.js'
import SupplierForm from './SupplierForm.jsx'
import styles from './SuppliersPage.module.css'

/** Número para llamar: sin espacios ni lo que siga a una letra, como «int. 23». */
const getPhoneLink = (phone) => `tel:${phone.split(/\p{Letter}/u)[0].replace(/[^\d+]/g, '')}`

const columns = [
  {
    header: 'Razón social',
    render: ({ businessName, isActive }) => (
      <>
        {businessName}
        {!isActive && <Badge>Inactivo</Badge>}
      </>
    ),
  },
  { header: 'CUIT', render: ({ cuit }) => <span className={styles.cuit}>{formatCuit(cuit)}</span> },
  { header: 'Email', render: ({ email }) => email && <a className={styles.email} href={`mailto:${email}`}>{email}</a> },
  { header: 'Teléfono', render: ({ phone }) => phone && <a href={getPhoneLink(phone)}>{phone}</a> },
]

function matches({ businessName, cuit }, search) {
  return includesText(businessName, search) || cuit.includes(normalizeCuit(search))
}

export default function SuppliersPage() {
  const { isAdmin } = useAuth()
  const [search, setSearch] = useState('')
  const [includeInactive, setIncludeInactive] = useState(false)
  const { suppliers, error, isLoading, reload } = useSuppliers({ includeInactive })
  const abm = useAbm({
    label: 'el proveedor',
    getName: (supplier) => supplier.businessName,
    activate: activateSupplier,
    deactivate: deactivateSupplier,
    reload,
  })

  const visibleSuppliers = suppliers?.filter((supplier) => matches(supplier, search)) ?? []

  const renderActions = (supplier) => (
    <RowActions
      name={supplier.businessName}
      isActive={supplier.isActive}
      disabled={isLoading}
      onEdit={() => abm.openEdit(supplier)}
      onDeactivate={() => abm.openDeactivate(supplier)}
      onActivate={() => abm.handleActivate(supplier)}
    />
  )

  return (
    <>
      <PageHeader title="Proveedores">
        {isAdmin && <Button onClick={abm.openCreate}>Nuevo proveedor</Button>}
      </PageHeader>

      <SearchField label="Buscar" placeholder="Razón social o CUIT" value={search} onSearch={setSearch} />
      {isAdmin && <Checkbox label="Mostrar inactivos" checked={includeInactive} onChange={setIncludeInactive} />}

      <FetchState data={suppliers} error={error} onRetry={reload}>
        <p role="status">{getSummary(suppliers, visibleSuppliers)}</p>
        {visibleSuppliers.length > 0 && (
          <DataTable
            caption="Proveedores"
            columns={columns}
            rows={visibleSuppliers}
            renderActions={isAdmin ? renderActions : undefined}
          />
        )}
      </FetchState>

      {abm.dialog?.type === 'form' && (
        <SupplierForm supplier={abm.dialog.item} onSaved={abm.handleSaved} onClose={abm.closeDialog} />
      )}
      {abm.dialog?.type === 'deactivate' && (
        <ConfirmDialog
          title={`¿Desactivar «${abm.dialog.item.businessName}»?`}
          confirmLabel="Desactivar"
          onConfirm={abm.handleDeactivate}
          onClose={abm.closeDialog}
        >
          <p>
            Deja de aparecer en los listados, pero sus costos y movimientos se conservan. Lo podés reactivar cuando
            quieras.
          </p>
        </ConfirmDialog>
      )}
    </>
  )
}

function getSummary(suppliers, visibleSuppliers) {
  if (!suppliers?.length) return 'Todavía no hay proveedores para mostrar.'
  if (!visibleSuppliers.length) return 'Ningún proveedor coincide con la búsqueda.'
  return visibleSuppliers.length === 1 ? '1 proveedor' : `${visibleSuppliers.length} proveedores`
}
