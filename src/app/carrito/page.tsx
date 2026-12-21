import type { Metadata } from 'next'
import CartView from '@/components/CartView'
import { getProducts } from '@/lib/catalog'

export const metadata: Metadata = {
  title: 'Carrito',
  robots: { index: false, follow: false },
}

export default async function CartPage() {
  const suggestions = await getProducts({ sort: 'novedad', limit: 4 })
  return <CartView suggestions={suggestions} />
}
