'use client'

import Select from '@/components/Select'
import { statusTone } from '@/components/admin/Badges'
import { setOrderStatus, STATUSES, statusLabel } from '@/lib/admin/orders'
import type { AdminOrder } from '@/lib/order-inbox'

/** Cambia el estado de un pedido. Se ve con el color del estado. */
export default function OrderStatusSelect({ order, onError }: { order: AdminOrder; onError?: (msg: string) => void }) {
  return (
    <Select
      value={order.status}
      onChange={(e) => {
        try {
          setOrderStatus(order.number, e.target.value as AdminOrder['status'])
        } catch {
          onError?.('No se pudo guardar el estado: se llenó el espacio del navegador.')
        }
      }}
      aria-label={`Estado del pedido ${order.number}`}
      wrapperClassName={`rounded-full ${statusTone[order.status].replace('line-through', '')}`}
      className={`h-11 rounded-full border-0 text-sm font-bold outline-none focus-visible:ring-2 focus-visible:ring-ink ${statusTone[order.status].replace('line-through', '')}`}
    >
      {STATUSES.map((s) => <option key={s} value={s}>{statusLabel(s, order)}</option>)}
    </Select>
  )
}
