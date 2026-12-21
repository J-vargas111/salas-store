// Traduce los filtros del catálogo a la URL y de vuelta. Formato fijo:
//   /tienda?categoria=ropa&talla=m,l&marca=tempo&color=negro&precio=100-200&oferta=1&q=reloj&orden=precio-asc
// Valores múltiples separados por coma. "novedad" es el orden por defecto y no se escribe.
// Se usa tanto en el servidor (páginas) como en el navegador (componentes de filtros).

import type { ProductFilters, ProductSort } from '@/lib/catalog'

export type SearchParams = { [key: string]: string | string[] | undefined }

/** Filtros que se pueden elegir desde la interfaz (sin `limit`). */
export type CatalogFilters = Omit<ProductFilters, 'limit'>

/** Filtros de lista, en el orden en que se escriben en la URL. */
export const LIST_KEYS = ['categories', 'sizes', 'brands', 'colors', 'prices'] as const
export type ListKey = (typeof LIST_KEYS)[number]

const PARAM: Record<ListKey, string> = {
  categories: 'categoria',
  sizes: 'talla',
  brands: 'marca',
  colors: 'color',
  prices: 'precio',
}

const SORTS: ProductSort[] = ['novedad', 'precio-asc', 'precio-desc']
export const DEFAULT_SORT: ProductSort = 'novedad'

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)

const list = (v: string | string[] | undefined) => {
  const values = (first(v) ?? '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
  return values.length ? [...new Set(values)] : undefined
}

export function parseFilters(params: SearchParams): CatalogFilters {
  const filters: CatalogFilters = {}
  for (const key of LIST_KEYS) {
    const values = list(params[PARAM[key]])
    if (values) filters[key] = values
  }
  if (first(params.oferta) === '1') filters.onSale = true
  const q = first(params.q)?.trim()
  if (q) filters.search = q
  const sort = first(params.orden) as ProductSort | undefined
  filters.sort = sort && SORTS.includes(sort) ? sort : DEFAULT_SORT
  return filters
}

/** Arma la query string (sin "?"). Las comas se dejan sin codificar para que la URL sea legible. */
export function buildQuery(filters: CatalogFilters): string {
  const parts: string[] = []
  for (const key of LIST_KEYS) {
    const values = filters[key]
    if (values?.length) parts.push(`${PARAM[key]}=${values.map(encodeURIComponent).join(',')}`)
  }
  if (filters.onSale) parts.push('oferta=1')
  if (filters.search?.trim()) parts.push(`q=${encodeURIComponent(filters.search.trim())}`)
  if (filters.sort && filters.sort !== DEFAULT_SORT) parts.push(`orden=${filters.sort}`)
  return parts.join('&')
}

export const catalogHref = (basePath: string, filters: CatalogFilters) => {
  const query = buildQuery(filters)
  return query ? `${basePath}?${query}` : basePath
}

