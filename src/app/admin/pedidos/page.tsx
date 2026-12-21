import type { Metadata } from 'next'
import { Suspense } from 'react'
import OrderList from '@/components/admin/OrderList'
import { getSeedOrders } from '@/lib/admin/seed'

export const metadata: Metadata = { title: 'Pedidos' }

export default async function OrdersPage() {
  const orders = await getSeedOrders()
  return (
    <Suspense>
      <OrderList seedOrders={orders} />
    </Suspense>
  )
}
