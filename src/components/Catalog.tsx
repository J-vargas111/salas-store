'use client'

import { useCallback, useOptimistic, useState, useTransition, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import BottomSheet from '@/components/BottomSheet'
import FilterPanel from '@/components/FilterPanel'
import ProductCard from '@/components/ProductCard'
import SectionTitle from '@/components/SectionTitle'
import Select from '@/components/Select'
import type { Facets, ProductSort } from '@/lib/catalog'
import { catalogHref, LIST_KEYS, type CatalogFilters, type ListKey } from '@/lib/catalog-params'
import type { Product } from '@/types'

interface Props {
  /** Ruta de la vista: '/tienda' o '/categoria/<slug>'. */
  basePath: string
  title: string
  kicker: string
  /** Último tramo de la ruta de navegación (Inicio / …). */
  crumb: string
  filters: CatalogFilters
  facets: Facets
  products: Product[]
  /** Productos sugeridos cuando no hay resultados. */
  suggestions: Product[]
  fixedCategory?: boolean
}

const SORT_OPTIONS: { value: ProductSort; label: string }[] = [
  { value: 'novedad', label: 'Novedades' },
  { value: 'precio-asc', label: 'Precio: menor a mayor' },
  { value: 'precio-desc', label: 'Precio: mayor a menor' },
]

const FILTER_NAMES: Record<ListKey, string> = {
  categories: 'Categoría',
  sizes: 'Talla',
  brands: 'Marca',
  colors: 'Color',
  prices: 'Precio',
}

/**
 * Vista de catálogo compartida por /tienda y /categoria/[slug].
 * Los filtros viven en la URL: cada cambio hace router.push y el servidor devuelve los productos.
 */
export default function Catalog(props: Props) {
  const { basePath, title, kicker, crumb, facets, products, suggestions, fixedCategory } = props
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  // Muestra la selección nueva al instante mientras llegan los productos del servidor.
  const [filters, setOptimisticFilters] = useOptimistic(props.filters)
  const [sheetOpen, setSheetOpen] = useState(false)
  const closeSheet = useCallback(() => setSheetOpen(false), [])

  const apply = (next: CatalogFilters) =>
    startTransition(() => {
      setOptimisticFilters(next)
      router.push(catalogHref(basePath, next), { scroll: false })
    })

  const toggle = (key: ListKey, value: string) => {
    const current = filters[key] ?? []
    const values = current.includes(value) ? current.filter((v) => v !== value) : [...current, value]
    apply({ ...filters, [key]: values.length ? values : undefined })
  }
  const toggleSale = () => apply({ ...filters, onSale: filters.onSale ? undefined : true })
  const clearAll = () => apply({ sort: filters.sort })

  const submitSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const q = String(new FormData(e.currentTarget).get('q') ?? '').trim()
    apply({ ...filters, search: q || undefined })
  }

  // Etiqueta visible de cada valor seleccionado (para los chips).
  const labelOf = (key: ListKey, value: string) => facets[key].find((o) => o.value === value)?.label ?? value
  const chips = [
    ...LIST_KEYS.filter((k) => !(fixedCategory && k === 'categories')).flatMap((key) =>
      (filters[key] ?? []).map((value) => ({
        id: `${key}:${value}`,
        label: `${FILTER_NAMES[key]}: ${labelOf(key, value)}`,
        remove: () => toggle(key, value),
      })),
    ),
    ...(filters.onSale ? [{ id: 'oferta', label: 'En oferta', remove: toggleSale }] : []),
    ...(filters.search ? [{ id: 'q', label: `“${filters.search}”`, remove: () => apply({ ...filters, search: undefined }) }] : []),
  ]
  const activeCount = chips.length
  const count = `${products.length} ${products.length === 1 ? 'producto' : 'productos'}`

  const panel = (
    <FilterPanel
      facets={facets}
      filters={filters}
      fixedCategory={fixedCategory}
      onToggle={toggle}
      onToggleSale={toggleSale}
    />
  )

  return (
    <section className="bg-sand/60">
      <div className="mx-auto max-w-[1320px] px-4 pb-20 pt-10 sm:px-6 lg:pb-28 lg:pt-14">
        <nav aria-label="Ruta de navegación" className="mb-6 text-sm text-smoke">
          <Link href="/" className="transition hover:text-blood">Inicio</Link>
          <span className="mx-2">/</span>
          <span className="font-semibold text-ink">{crumb}</span>
        </nav>

        <SectionTitle kicker={kicker} title={title} action={<p className="text-sm text-smoke" aria-live="polite">{count}</p>} />

        {/* Barra de herramientas: filtros (móvil), búsqueda y orden */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            className="inline-flex h-12 items-center gap-2 rounded-full border-2 border-ink px-5 text-sm font-bold lg:hidden"
          >
            <SlidersHorizontal size={16} />
            Filtros
            {activeCount > 0 && (
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-blood px-1 text-[11px] text-white">{activeCount}</span>
            )}
          </button>

          <form onSubmit={submitSearch} role="search" className="order-last flex h-12 w-full items-center gap-2 rounded-full bg-white px-4 sm:order-none sm:w-auto sm:flex-1 lg:max-w-sm">
            <Search size={18} className="shrink-0 text-smoke" />
            <label htmlFor="catalog-q" className="sr-only">Buscar productos</label>
            <input
              key={filters.search ?? ''}
              id="catalog-q"
              name="q"
              type="search"
              defaultValue={filters.search}
              placeholder="Buscar productos"
              className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-smoke"
            />
          </form>

          <label className="ml-auto flex items-center gap-2 text-sm">
            <span className="hidden text-smoke sm:inline">Ordenar por</span>
            <Select
              value={filters.sort}
              onChange={(e) => apply({ ...filters, sort: e.target.value as ProductSort })}
              className="h-12 rounded-full border-2 border-ink/15 bg-bone font-bold outline-none focus:border-ink"
              aria-label="Ordenar productos"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </Select>
          </label>
        </div>

        {/* Filtros activos */}
        {activeCount > 0 && (
          <div className="mb-8 flex flex-wrap items-center gap-2">
            {chips.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={c.remove}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-ink pl-4 pr-3 text-sm font-semibold text-bone transition hover:bg-blood"
                aria-label={`Quitar filtro ${c.label}`}
              >
                {c.label}
                <X size={14} />
              </button>
            ))}
            <button type="button" onClick={clearAll} className="h-9 px-2 text-sm font-bold underline underline-offset-4 hover:text-blood">
              Limpiar todo
            </button>
          </div>
        )}

        <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
          <aside className="hidden lg:block" aria-label="Filtros">{panel}</aside>

          <div aria-busy={isPending} className={`transition-opacity duration-200 ${isPending ? 'pointer-events-none opacity-50' : ''}`}>
            {products.length > 0 ? (
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-x-6">
                {products.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            ) : (
              <div>
                <div className="rounded-3xl bg-bone px-6 py-14 text-center">
                  <p className="font-display text-4xl">SIN RESULTADOS</p>
                  <p className="mt-2 text-smoke">No encontramos productos con esos filtros.</p>
                  <button
                    type="button"
                    onClick={clearAll}
                    className="mt-6 h-12 rounded-full bg-ink px-6 font-bold text-bone transition hover:bg-blood"
                  >
                    Limpiar filtros
                  </button>
                </div>
                {suggestions.length > 0 && (
                  <>
                    <p className="mb-6 mt-14 text-sm font-bold text-blood">Te puede interesar</p>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-x-6">
                      {suggestions.map((p) => (
                        <ProductCard key={p.id} product={p} />
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {sheetOpen && (
        <BottomSheet
          className="lg:hidden"
          onClose={closeSheet}
          title={<h2 className="font-display text-3xl">FILTROS</h2>}
          footer={
            <div className="flex items-center gap-3">
              {activeCount > 0 && (
                <button type="button" onClick={clearAll} className="h-14 px-4 font-bold underline underline-offset-4">
                  Limpiar
                </button>
              )}
              <button
                type="button"
                onClick={closeSheet}
                className="h-14 flex-1 rounded-full bg-ink font-bold text-bone transition hover:bg-blood"
              >
                {isPending ? 'Cargando…' : `Ver ${count}`}
              </button>
            </div>
          }
        >
          <div className="pt-6">{panel}</div>
        </BottomSheet>
      )}
    </section>
  )
}
