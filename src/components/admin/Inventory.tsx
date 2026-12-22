'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Minus, Plus, Search } from 'lucide-react'
import PageHeader from '@/components/admin/PageHeader'
import ProductThumb from '@/components/admin/ProductThumb'
import { StockBadge } from '@/components/admin/Badges'
import { alertVariants, setThreshold, stockLevel, useThreshold } from '@/lib/admin/inventory'
import { setVariantStock, useAdminProducts } from '@/lib/admin/products'
import { StorageFullError, useHydrated } from '@/lib/admin/storage'
import { slugify } from '@/lib/slug'
import type { Product, Variant } from '@/types'

const levelRing = { agotado: 'border-blood/50 bg-blood/5', poco: 'border-warn/50 bg-warn/5', ok: 'border-ink/10 bg-white' }

/** /admin/inventario: stock por talla con edición rápida, umbral de poco stock y filtro de alertas. */
export default function Inventory({ seedProducts }: { seedProducts: Product[] }) {
  const ready = useHydrated()
  const products = useAdminProducts(seedProducts)
  const threshold = useThreshold()
  const [onlyAlerts, setOnlyAlerts] = useState(useSearchParams().get('alertas') === '1')
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')

  const words = slugify(query).split('-').filter(Boolean)
  const rows = products.filter((p) => {
    if (onlyAlerts && alertVariants(p, threshold).length === 0) return false
    const haystack = slugify([p.name, p.brand, ...p.variants.map((v) => v.sku)].join(' '))
    return words.every((w) => haystack.includes(w))
  })
  const all = products.flatMap((p) => p.variants)
  const soldOut = all.filter((v) => v.stock <= 0).length
  const low = all.filter((v) => stockLevel(v.stock, threshold) === 'poco').length

  const update = (p: Product, v: Variant, stock: number) => {
    try {
      setVariantStock(seedProducts, p.id, v.id, stock)
      setError('')
    } catch (e) {
      setError(e instanceof StorageFullError ? e.message : 'No se pudo guardar el cambio.')
    }
  }

  return (
    <>
      <PageHeader title="Inventario" description={ready ? `${soldOut} tallas agotadas · ${low} con poco stock` : undefined} />

      <div className="mb-5 flex flex-wrap items-center gap-3">
        <label className="relative block min-w-0 flex-1 basis-64">
          <span className="sr-only">Buscar en el inventario</span>
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-smoke" aria-hidden="true" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar por nombre, marca o SKU" className="h-11 w-full rounded-xl border-2 border-ink/10 bg-white pl-11 pr-4 text-base outline-none focus:border-ink" />
        </label>
        <label className="flex h-12 cursor-pointer items-center gap-2 rounded-xl border-2 border-ink/10 bg-white px-4 font-semibold">
          <input type="checkbox" checked={onlyAlerts} onChange={(e) => setOnlyAlerts(e.target.checked)} className="h-5 w-5 accent-ink" />
          Solo alertas
        </label>
        <label className="flex h-12 items-center gap-2 rounded-xl border-2 border-ink/10 bg-white pl-4 pr-1.5 text-sm font-semibold">
          Poco stock si hay
          <input
            type="number"
            min={0}
            max={999}
            key={threshold}
            defaultValue={threshold}
            onBlur={(e) => {
              const n = Number(e.target.value)
              if (e.target.value.trim() === '' || !Number.isInteger(n) || n < 0 || n > 999) {
                e.target.value = String(threshold)
                return
              }
              try {
                setThreshold(n)
              } catch {
                setError('No se pudo guardar el umbral.')
              }
            }}
            onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
            className="h-11 w-16 rounded-lg border-2 border-ink/10 text-center text-base outline-none focus:border-ink"
            aria-label="Umbral de poco stock (unidades por talla)"
          />
          <span className="pr-2">o menos</span>
        </label>
      </div>

      {error && <p role="alert" className="mb-4 rounded-xl bg-blood/10 px-4 py-3 text-sm font-semibold text-blood">{error}</p>}

      {!ready ? (
        <p className="py-24 text-center text-smoke" role="status">Cargando…</p>
      ) : rows.length === 0 ? (
        <p className="rounded-2xl border border-ink/10 bg-white px-5 py-16 text-center text-smoke" role="status">
          {onlyAlerts ? 'No hay tallas en alerta. ¡Todo el inventario está por encima del umbral!' : 'No hay productos con esa búsqueda.'}
        </p>
      ) : (
        <ul className="space-y-3">
          {rows.map((p) => (
            <li key={p.id} className="rounded-2xl border border-ink/10 bg-white p-4 sm:p-5">
              <div className="mb-3 flex items-center gap-3">
                <ProductThumb product={p} size={44} />
                <div className="min-w-0 flex-1">
                  <Link href={`/admin/productos/${p.id}`} className="-my-3 block truncate py-3 font-semibold hover:underline">{p.name}</Link>
                  <p className="text-sm text-smoke">{p.brand}{!p.is_active && ' · Inactivo'}</p>
                </div>
              </div>
              <ul className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-5">
                {p.variants.map((v) => {
                  const level = stockLevel(v.stock, threshold)
                  return (
                    <li key={v.id} className={`rounded-xl border-2 p-2.5 ${levelRing[level]}`}>
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="font-bold">{v.size === 'Única' ? 'Única' : `Talla ${v.size}`}</span>
                        {level !== 'ok' && <StockBadge level={level}>{level === 'agotado' ? 'Agotado' : 'Poco'}</StockBadge>}
                      </div>
                      <div className="flex items-center">
                        <button type="button" onClick={() => update(p, v, v.stock - 1)} disabled={v.stock <= 0} aria-label={`Restar 1 a ${p.name}, talla ${v.size}`} className="grid h-11 w-11 shrink-0 place-items-center rounded-l-lg border-2 border-r-0 border-ink/10 bg-white hover:bg-bone disabled:opacity-40">
                          <Minus size={15} />
                        </button>
                        <input
                          key={v.stock}
                          defaultValue={v.stock}
                          inputMode="numeric"
                          onBlur={(e) => {
                            const n = Number(e.target.value)
                            if (e.target.value.trim() !== '' && Number.isInteger(n) && n >= 0 && n !== v.stock) update(p, v, n)
                            else e.target.value = String(v.stock)
                          }}
                          onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
                          aria-label={`Stock de ${p.name}, talla ${v.size}`}
                          className="h-11 w-full min-w-0 border-2 border-ink/10 bg-white text-center text-base font-semibold outline-none focus:border-ink"
                        />
                        <button type="button" onClick={() => update(p, v, v.stock + 1)} aria-label={`Sumar 1 a ${p.name}, talla ${v.size}`} className="grid h-11 w-11 shrink-0 place-items-center rounded-r-lg border-2 border-l-0 border-ink/10 bg-white hover:bg-bone">
                          <Plus size={15} />
                        </button>
                      </div>
                      <p className="mt-1.5 truncate text-xs text-smoke">{v.sku}</p>
                    </li>
                  )
                })}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
