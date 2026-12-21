'use client'

// Pedidos del panel de demo: los de ejemplo (del servidor, con fecha relativa) más los que llegan
// del checkout (localStorage), con los cambios de estado guardados aparte.

import { useMemo } from 'react'
import { createLocalStore } from '@/lib/admin/storage'
import { isPickup } from '@/lib/order'
import { ORDER_INBOX_KEY, type AdminOrder, type OrderStatus } from '@/lib/order-inbox'
import type { SeedOrder } from '@/lib/admin/seed'

export const STATUS_KEY = 'salas-store:admin:estados:v1'

export const STATUSES: OrderStatus[] = ['pendiente', 'pagado', 'enviado', 'entregado', 'cancelado']

const isOrder = (o: unknown): o is AdminOrder =>
  !!o && typeof o === 'object' && typeof (o as AdminOrder).number === 'string' && Array.isArray((o as AdminOrder).items) &&
  typeof (o as AdminOrder).totals?.total === 'number' && typeof (o as AdminOrder).customer?.firstName === 'string'

const inbox = createLocalStore<AdminOrder[]>(ORDER_INBOX_KEY, (d) => (Array.isArray(d) ? d.filter(isOrder) : null))
const statuses = createLocalStore<Record<string, OrderStatus>>(STATUS_KEY, (d) =>
  d && typeof d === 'object' && !Array.isArray(d) ? (d as Record<string, OrderStatus>) : null,
)

// Momento de referencia para las fechas relativas de los pedidos de ejemplo (fijo durante la visita).
let seedNow: number | null = null
const toDate = (minutesAgo: number) => {
  seedNow ??= Date.now()
  return new Date(seedNow - minutesAgo * 60_000).toISOString()
}

/** Etiqueta del estado. "enviado" en un pedido para recoger se muestra como "Listo para recoger". */
export function statusLabel(status: OrderStatus, order?: Pick<AdminOrder, 'totals'>) {
  if (status === 'enviado' && order && isPickup(order.totals)) return 'Listo para recoger'
  return { pendiente: 'Pendiente', pagado: 'Pagado', enviado: 'Enviado', entregado: 'Entregado', cancelado: 'Cancelado' }[status]
}

/** Todos los pedidos, del más reciente al más antiguo. */
export function useAdminOrders(seed: SeedOrder[]): AdminOrder[] {
  const received = inbox.useValue()
  const changed = statuses.useValue()
  return useMemo(() => {
    const base: AdminOrder[] = [
      ...(received ?? []),
      ...seed.map(({ minutesAgo, ...o }) => ({ ...o, created_at: toDate(minutesAgo) })),
    ]
    return base
      .map((o) => ({ ...o, status: changed?.[o.number] ?? o.status }))
      .sort((a, b) => b.created_at.localeCompare(a.created_at))
  }, [received, changed, seed])
}

export function setOrderStatus(number: string, status: OrderStatus) {
  statuses.write({ ...(statuses.read() ?? {}), [number]: status })
}

export function clearOrders() {
  inbox.write(null)
  statuses.write(null)
}
