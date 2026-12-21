import type { Metadata } from 'next'
import Dashboard from '@/components/admin/Dashboard'
import { getAllProducts } from '@/lib/catalog'
import { getSeedOrders } from '@/lib/admin/seed'

export const metadata: Metadata = { title: 'Resumen' }

export default async function AdminHome() {
  const [products, orders] = await Promise.all([getAllProducts(), getSeedOrders()])
  return <Dashboard seedProducts={products} seedOrders={orders} />
}
