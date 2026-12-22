'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Plus, Search } from 'lucide-react'
import PageHeader from '@/components/admin/PageHeader'
import ProductThumb from '@/components/admin/ProductThumb'
import { ActiveBadge, StockBadge } from '@/components/admin/Badges'
import Select from '@/components/Select'
import { alertVariants, totalStock, useThreshold } from '@/lib/admin/inventory'
import { useAdminProducts } from '@/lib/admin/products'
import { useHydrated } from '@/lib/admin/storage'
import { formatCOP } from '@/lib/format'
import { slugify } from '@/lib/slug'
import type { Category, Product } from '@/types'

type StatusFilter = 'todos' | 'activos' | 'inactivos'

/** /admin/productos: lista con búsqueda (nombre, marca, SKU) y filtros por categoría y estado. */
export default function ProductList({ seedProducts, categories }: { seedProducts: Product[]; categories: Category[] }) {
  const ready = useHydrated()
  const products = useAdminProducts(seedProducts)
  const threshold = useThreshold()
  const saved = useSearchParams().get('guardado')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [status, setStatus] = useState<StatusFilter>('todos')

  const words = slugify(query).split('-').filter(Boolean)
  const catName = (id: string) => categories.find((c) => c.id === id)?.name ?? '—'
  const filtered = products.filter((p) => {
    if (category && p.category_id !== category) return false
    if (status === 'activos' && !p.is_active) return false
    if (status === 'inactivos' && p.is_active) return false
    const haystack = slugify([p.name, p.brand, p.color, ...p.variants.map((v) => v.sku)].join(' '))
    return words.every((w) => haystack.includes(w))
  })

  const stockCell = (p: Product) => {
    const alerts = alertVariants(p, threshold)
    const total = totalStock(p)
    if (total === 0) return <StockBadge level="agotado">Agotado</StockBadge>
    if (alerts.length) return <StockBadge level="poco">{total} und. · {alerts.length} en alerta</StockBadge>
    return <StockBadge level="ok">{total} und.</StockBadge>
  }

  return (
    <>
      <PageHeader
        title="Productos"
        description={ready ? `${products.length} productos` : undefined}
        actions={
          <Link href="/admin/productos/nuevo" className="flex h-11 items-center gap-2 rounded-full bg-ink px-5 font-bold text-bone transition hover:bg-ink/85">
            <Plus size={18} aria-hidden="true" /> Nuevo producto
          </Link>
        }
      />

      {saved && ready && (
        <p role="status" className="mb-6 rounded-xl bg-success/12 px-4 py-3 text-sm font-semibold text-success">
          {saved === 'borrado' ? 'Producto borrado.' : 'Producto guardado.'}
        </p>
      )}

      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_200px_170px]">
        <label className="relative block">
          <span className="sr-only">Buscar productos</span>
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-smoke" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nombre, marca o SKU"
            className="h-11 w-full rounded-xl border-2 border-ink/10 bg-white pl-11 pr-4 text-base outline-none focus:border-ink"
          />
        </label>
        <Select aria-label="Filtrar por categoría" value={category} onChange={(e) => setCategory(e.target.value)} className="h-11 rounded-xl border-2 border-ink/10 bg-white text-base outline-none focus:border-ink">
          <option value="">Todas las categorías</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </Select>
        <Select aria-label="Filtrar por estado" value={status} onChange={(e) => setStatus(e.target.value as StatusFilter)} className="h-11 rounded-xl border-2 border-ink/10 bg-white text-base outline-none focus:border-ink">
          <option value="todos">Todos</option>
          <option value="activos">Activos</option>
          <option value="inactivos">Inactivos</option>
        </Select>
      </div>

      {!ready ? (
        <p className="py-24 text-center text-smoke" role="status">Cargando…</p>
      ) : filtered.length === 0 ? (
        <p className="rounded-2xl border border-ink/10 bg-white px-5 py-16 text-center text-smoke" role="status">No hay productos con esos filtros.</p>
      ) : (
        <>
          <p className="sr-only" role="status">{filtered.length} productos</p>
          {/* Tabla (desde 768px) */}
          <div className="hidden overflow-hidden rounded-2xl border border-ink/10 bg-white md:block">
            <table className="w-full text-left text-[15px]">
              <thead className="border-b border-ink/10 text-sm text-smoke">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">Producto</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Categoría</th>
                  <th scope="col" className="px-3 py-3 text-right font-semibold">Precio</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Stock</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Estado</th>
                  <th scope="col" className="px-5 py-3"><span className="sr-only">Acciones</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {filtered.map((p) => (
                  <tr key={p.id} className="transition hover:bg-bone/50">
                    <td className="px-5 py-3">
                      <span className="flex items-center gap-3">
                        <ProductThumb product={p} />
                        <span className="min-w-0">
                          <span className="block font-semibold">{p.name}</span>
                          <span className="block text-sm text-smoke">{p.brand}</span>
                        </span>
                      </span>
                    </td>
                    <td className="px-3 py-3">{catName(p.category_id)}</td>
                    <td className="px-3 py-3 text-right">
                      <span className="block font-semibold">{formatCOP(p.price)}</span>
                      {p.compare_at_price && <span className="block text-sm text-smoke line-through">{formatCOP(p.compare_at_price)}</span>}
                    </td>
                    <td className="px-3 py-3">{stockCell(p)}</td>
                    <td className="px-3 py-3"><ActiveBadge active={p.is_active} /></td>
                    <td className="px-5 py-3 text-right">
                      <Link href={`/admin/productos/${p.id}`} className="inline-flex h-10 items-center rounded-full border-2 border-ink/15 px-4 text-sm font-bold transition hover:border-ink" aria-label={`Editar ${p.name}`}>
                        Editar
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Tarjetas (móvil) */}
          <ul className="space-y-3 md:hidden">
            {filtered.map((p) => (
              <li key={p.id}>
                <Link href={`/admin/productos/${p.id}`} className="flex gap-3 rounded-2xl border border-ink/10 bg-white p-4" aria-label={`Editar ${p.name}`}>
                  <ProductThumb product={p} size={64} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{p.name}</span>
                    <span className="block text-sm text-smoke">{p.brand} · {catName(p.category_id)}</span>
                    <span className="mt-1 block font-semibold">{formatCOP(p.price)}</span>
                    <span className="mt-2 flex flex-wrap gap-1.5">{stockCell(p)} <ActiveBadge active={p.is_active} /></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  )
}
