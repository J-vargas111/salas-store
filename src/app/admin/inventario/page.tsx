import type { Metadata } from 'next'
import { Suspense } from 'react'
import Inventory from '@/components/admin/Inventory'
import { getAllProducts } from '@/lib/catalog'

export const metadata: Metadata = { title: 'Inventario' }

export default async function InventoryPage() {
  const products = await getAllProducts()
  return (
    <Suspense>
      <Inventory seedProducts={products} />
    </Suspense>
  )
}
