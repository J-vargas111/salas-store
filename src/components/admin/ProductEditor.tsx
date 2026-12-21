'use client'

import Link from 'next/link'
import ProductForm from '@/components/admin/ProductForm'
import { useAdminProducts } from '@/lib/admin/products'
import { useHydrated } from '@/lib/admin/storage'
import type { Category, Product } from '@/types'

interface Props {
  seedProducts: Product[]
  categories: Category[]
  /** Sin id: crear producto. */
  productId?: string
}

/** Espera a leer el navegador y monta el formulario con el producto (o vacío para crear). */
export default function ProductEditor({ seedProducts, categories, productId }: Props) {
  const ready = useHydrated()
  const products = useAdminProducts(seedProducts)
  if (!ready) return <p className="py-24 text-center text-smoke" role="status">Cargando…</p>

  const product = productId ? products.find((p) => p.id === productId) : undefined
  if (productId && !product) {
    return (
      <div className="rounded-2xl border border-ink/10 bg-white px-5 py-16 text-center">
        <h1 className="font-display text-4xl">PRODUCTO NO ENCONTRADO</h1>
        <p className="mt-2 text-smoke">Puede que se haya borrado o que se restablecieran los datos de demo.</p>
        <Link href="/admin/productos" className="mt-6 inline-flex h-11 items-center rounded-full bg-ink px-5 font-bold text-bone">Volver a productos</Link>
      </div>
    )
  }
  return <ProductForm key={product?.id ?? 'nuevo'} seedProducts={seedProducts} products={products} categories={categories} product={product} />
}
