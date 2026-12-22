import type { Metadata } from 'next'
import OrderDetail from '@/components/admin/OrderDetail'
import { getSeedOrders } from '@/lib/admin/seed'

export const metadata: Metadata = { title: 'Pedido' }

// El pedido se busca en el navegador: los del checkout solo existen en localStorage.
export default async function OrderPage({ params }: { params: Promise<{ numero: string }> }) {
  const { numero } = await params
  const orders = await getSeedOrders()
  return <OrderDetail seedOrders={orders} number={decodeURIComponent(numero)} />
}
