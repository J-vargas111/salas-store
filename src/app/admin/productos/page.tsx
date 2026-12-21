import type { Metadata } from 'next'
import { Suspense } from 'react'
import ProductList from '@/components/admin/ProductList'
import { getAllProducts, getCategories } from '@/lib/catalog'

export const metadata: Metadata = { title: 'Productos' }

export default async function AdminProductsPage() {
  const [products, categories] = await Promise.all([getAllProducts(), getCategories()])
  return (
    <Suspense>
      <ProductList seedProducts={products} categories={categories} />
    </Suspense>
  )
}
