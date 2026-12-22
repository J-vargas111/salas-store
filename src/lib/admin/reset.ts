'use client'

import { clearThreshold } from '@/lib/admin/inventory'
import { clearOrders } from '@/lib/admin/orders'
import { clearPhotos } from '@/lib/admin/photos'
import { clearProducts } from '@/lib/admin/products'

/** "Restablecer datos de demo": borra productos editados, fotos, pedidos guardados (también los del checkout), estados y umbral. */
export async function resetDemoData() {
  clearProducts()
  clearOrders()
  clearThreshold()
  await clearPhotos()
}
