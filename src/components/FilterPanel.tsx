'use client'

import type { Facets, FacetOption } from '@/lib/catalog'
import type { CatalogFilters, ListKey } from '@/lib/catalog-params'

interface Props {
  facets: Facets
  filters: CatalogFilters
  /** Oculta el filtro de categoría (en /categoria/[slug] la categoría es fija). */
  fixedCategory?: boolean
  onToggle: (key: ListKey, value: string) => void
  onToggleSale: () => void
}

/** Controles de filtros. Se usa en la barra lateral (escritorio) y en el bottom sheet (móvil). */
export default function FilterPanel({ facets, filters, fixedCategory, onToggle, onToggleSale }: Props) {
  const selected = (key: ListKey, value: string) => !!filters[key]?.includes(value)

  const checkList = (key: ListKey, options: FacetOption[]) => (
    <ul className="space-y-1">
      {options.map((o) => (
        <li key={o.value}>
          <label className="flex min-h-10 cursor-pointer items-center gap-3 text-[15px]">
            <input
              type="checkbox"
              checked={selected(key, o.value)}
              onChange={() => onToggle(key, o.value)}
              className="h-5 w-5 shrink-0 accent-ink"
            />
            {o.label}
          </label>
        </li>
      ))}
    </ul>
  )

  return (
    <div className="divide-y divide-ink/10">
      {facets.onSale && (
        <Group title="Ofertas">
          <label className="flex min-h-10 cursor-pointer items-center justify-between gap-3 text-[15px]">
            Solo productos en oferta
            <input
              type="checkbox"
              role="switch"
              checked={!!filters.onSale}
              onChange={onToggleSale}
              className="h-5 w-5 shrink-0 accent-blood"
            />
          </label>
        </Group>
      )}

      {!fixedCategory && facets.categories.length > 0 && (
        <Group title="Categoría">{checkList('categories', facets.categories)}</Group>
      )}

      {facets.sizes.length > 0 && (
        <Group title="Talla">
          <div className="flex flex-wrap gap-2">
            {facets.sizes.map((o) => {
              const on = selected('sizes', o.value)
              return (
                <button
                  key={o.value}
                  type="button"
                  onClick={() => onToggle('sizes', o.value)}
                  aria-pressed={on}
                  className={`h-10 min-w-11 rounded-xl px-3 text-sm font-bold transition ${
                    on ? 'bg-ink text-bone' : 'bg-ink/5 hover:bg-ink/10'
                  }`}
                >
                  {o.label}
                </button>
              )
            })}
          </div>
        </Group>
      )}

      {facets.prices.length > 0 && <Group title="Precio">{checkList('prices', facets.prices)}</Group>}
      {facets.brands.length > 0 && <Group title="Marca">{checkList('brands', facets.brands)}</Group>}
      {facets.colors.length > 0 && <Group title="Color">{checkList('colors', facets.colors)}</Group>}
    </div>
  )
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="py-5 first:pt-0">
      <legend className="mb-3 text-sm font-bold">{title}</legend>
      {children}
    </fieldset>
  )
}
