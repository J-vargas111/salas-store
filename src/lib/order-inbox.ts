// Pedidos que llegan del checkout de la tienda al panel de demo (/admin/pedidos).
// Se guardan en localStorage SIN el número de documento. En la fase 7 se reemplaza por la tabla `orders`.

import type { Customer, Order } from '@/lib/order'

export type OrderStatus = 'pendiente' | 'pagado' | 'enviado' | 'entregado' | 'cancelado'

/** Pedido tal como lo ve el panel: sin número de documento y con estado. */
export interface AdminOrder extends Omit<Order, 'customer'> {
  customer: Omit<Customer, 'documentNumber'>
  status: OrderStatus
}

export const ORDER_INBOX_KEY = 'salas-store:admin:pedidos-tienda:v1'

/** Guarda en el navegador una copia del pedido para el panel. Si no hay espacio, no interrumpe la compra. */
export function saveOrderToInbox(order: Order) {
  // Se quita el número de documento antes de guardar.
  const { documentNumber: _omit, ...customer } = order.customer
  const entry: AdminOrder = { ...order, customer, status: 'pendiente' }
  try {
    const raw = localStorage.getItem(ORDER_INBOX_KEY)
    const list: unknown = raw ? JSON.parse(raw) : []
    const next = [...(Array.isArray(list) ? list : []), entry]
    localStorage.setItem(ORDER_INBOX_KEY, JSON.stringify(next))
  } catch {
    // Sin espacio o sin localStorage: el pedido sigue su curso por WhatsApp.
  }
}
