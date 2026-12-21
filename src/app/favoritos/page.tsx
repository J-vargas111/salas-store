import type { Metadata } from 'next'
import FavoritesView from '@/components/FavoritesView'
import { getProducts } from '@/lib/catalog'

export const metadata: Metadata = {
  title: 'Favoritos',
  robots: { index: false, follow: false },
}

export default async function FavoritesPage() {
  const products = await getProducts()
  return <FavoritesView products={products} />
}
