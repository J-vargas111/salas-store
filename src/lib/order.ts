// Cálculos y textos del pedido. Lo usan el carrito, el checkout y la confirmación.

import { store } from '@/data/store'
import { formatCOP } from '@/lib/format'
import type { CartItem } from '@/types'

const NO_SIZE = 'Única'

/** Forma de entrega: envío a domicilio o recoger en el local (gratis). */
export type Delivery = 'domicilio' | 'recoger'

export interface OrderTotals {
  subtotal: number
  /** 0 = envío gratis o recoger en tienda. */
  shipping: number
  total: number
  delivery: Delivery
}

export interface Customer {
  firstName: string
  lastName: string
  email: string
  phone: string
  documentType: string
  documentNumber: string
  department: string
  city: string
  address: string
  neighborhood: string
  notes: string
}

/** Pedido de la demo. En la fase 7 se guarda en las tablas `orders` y `order_items`. */
export interface Order {
  number: string
  created_at: string
  items: CartItem[]
  totals: OrderTotals
  customer: Customer
  /** `id` de `store.paymentMethods`. */
  payment: string
}

export function orderTotals(items: CartItem[], delivery: Delivery = 'domicilio'): OrderTotals {
  const subtotal = items.reduce((n, i) => n + i.qty * i.price, 0)
  const shipping = delivery === 'recoger' || subtotal === 0 || subtotal >= store.freeShippingFrom ? 0 : store.shippingCost
  return { subtotal, shipping, total: subtotal + shipping, delivery }
}

/** Recoger en tienda (los pedidos guardados antes de esta opción no traen `delivery`: son a domicilio). */
export const isPickup = (totals: Pick<OrderTotals, 'delivery'>) => totals.delivery === 'recoger'

export const shippingLabel = (totals: OrderTotals) =>
  isPickup(totals) ? 'Recoger en tienda (gratis)' : totals.shipping === 0 ? 'Gratis' : formatCOP(totals.shipping)

export const paymentLabel = (id: string) => store.paymentMethods.find((m) => m.id === id)?.label ?? id

/** Número de pedido legible, ej. "SS-MJ8K2Q1A". Se genera al confirmar (nunca durante el render). */
export const newOrderNumber = () => `SS-${Date.now().toString(36).toUpperCase()}`

/**
 * Texto del pedido para WhatsApp. Sin `order` es el resumen del carrito;
 * con `order` agrega número, datos de envío y medio de pago.
 */
export function orderMessage(items: CartItem[], order?: Order): string {
  const totals = order?.totals ?? orderTotals(items)
  const lines = items.map((i) => {
    const size = i.size === NO_SIZE ? '' : ` · Talla ${i.size}`
    return `• ${i.name}${size} · x${i.qty} · ${formatCOP(i.price * i.qty)}`
  })
  const parts = [
    order ? `Hola ${store.name}, este es mi pedido ${order.number}:` : `Hola ${store.name}, quiero hacer este pedido:`,
    '',
    ...lines,
    '',
    `Subtotal: ${formatCOP(totals.subtotal)}`,
    isPickup(totals) ? 'Entrega: Recoger en tienda (gratis)' : `Envío: ${shippingLabel(totals)}`,
    `Total: ${formatCOP(totals.total)}`,
  ]
  if (order) {
    const c = order.customer
    parts.push(
      '',
      `Nombre: ${c.firstName} ${c.lastName}`,
      `Celular: ${c.phone}`,
      `Documento: ${c.documentType} ${c.documentNumber}`,
      ...(isPickup(totals)
        ? [`Recoger en: ${store.pickupAddress}`, `Horario: ${store.pickupHours}`]
        : [
            `Dirección: ${[c.address, c.neighborhood, c.city, c.department].filter(Boolean).join(', ')}`,
            ...(c.notes ? [`Indicaciones: ${c.notes}`] : []),
          ]),
      `Pago: ${paymentLabel(order.payment)}`,
    )
  }
  return parts.join('\n')
}

/** Clave de sessionStorage donde queda el último pedido para /pedido-confirmado. */
export const LAST_ORDER_KEY = 'salas-store:ultimo-pedido'
