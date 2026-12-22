// Datos iniciales del panel de demo, armados en el servidor con la capa de datos del catálogo.

import { seedOrders } from '@/data/orders'
import { getProductBySlug } from '@/lib/catalog'
import { orderTotals } from '@/lib/order'
import type { AdminOrder } from '@/lib/order-inbox'
import type { CartItem } from '@/types'

/** Pedido de ejemplo con fecha relativa: el navegador la convierte en fecha real al mostrarlo. */
export interface SeedOrder extends Omit<AdminOrder, 'created_at'> {
  minutesAgo: number
}

export async function getSeedOrders(): Promise<SeedOrder[]> {
  return Promise.all(
    seedOrders.map(async (spec) => {
      const items: CartItem[] = []
      for (const line of spec.items) {
        const product = await getProductBySlug(line.slug)
        const variant = product?.variants.find((v) => v.size === line.size)
        if (!product || !variant) continue
        items.push({
          variant_id: variant.id,
          product_id: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          size: variant.size,
          image: product.images[0]?.url,
          art: product.art,
          stock: variant.stock,
          qty: line.qty,
        })
      }
      return {
        number: spec.number,
        minutesAgo: spec.minutesAgo,
        status: spec.status,
        payment: spec.payment,
        items,
        totals: orderTotals(items, spec.delivery),
        customer: spec.customer,
      }
    }),
  )
}
