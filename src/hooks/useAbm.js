import { useState } from 'react'
import { useToast } from './useToast.js'

/**
 * Acciones comunes de los ABM: qué ventana está abierta, y guardar, desactivar y reactivar
 * con su aviso. label es el nombre con artículo, por ejemplo 'la categoría'.
 */
export function useAbm({ label, getName = (item) => item.name, activate, deactivate, reload }) {
  const showToast = useToast()

  // { type: 'form' | 'deactivate', item }, o null si no hay ninguna ventana abierta.
  const [dialog, setDialog] = useState(null)
  const closeDialog = () => setDialog(null)

  function finish(action, item) {
    closeDialog()
    showToast(`Se ${action} ${label} «${getName(item)}».`)
    reload()
  }

  return {
    dialog,
    closeDialog,
    openCreate: () => setDialog({ type: 'form' }),
    openEdit: (item) => setDialog({ type: 'form', item }),
    openDeactivate: (item) => setDialog({ type: 'deactivate', item }),

    handleSaved: (item) => finish('guardó', item),

    // Si falla, ConfirmDialog muestra el motivo.
    handleDeactivate: async () => {
      await deactivate(dialog.item.id)
      finish('desactivó', dialog.item)
    },

    handleActivate: async (item) => {
      try {
        await activate(item.id)
        finish('reactivó', item)
      } catch (error) {
        showToast(error.message, 'error')
      }
    },
  }
}
