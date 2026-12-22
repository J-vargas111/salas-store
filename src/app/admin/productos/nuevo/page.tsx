import type { Metadata } from 'next'
import ProductEditor from '@/components/admin/ProductEditor'
import { getAllProducts, getCategories } from '@/lib/catalog'

export const metadata: Metadata = { title: 'Nuevo producto' }

export default async function NewProductPage() {
  const [products, categories] = await Promise.all([getAllProducts(), getCategories()])
  return <ProductEditor seedProducts={products} categories={categories} />
}
