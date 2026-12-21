import type { Metadata } from 'next'
import ProductEditor from '@/components/admin/ProductEditor'
import { getAllProducts, getCategories } from '@/lib/catalog'

export const metadata: Metadata = { title: 'Editar producto' }

// El producto se busca en el navegador: los creados en la demo solo existen en localStorage.
export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const [products, categories] = await Promise.all([getAllProducts(), getCategories()])
  return <ProductEditor seedProducts={products} categories={categories} productId={decodeURIComponent(id)} />
}
