// Capa de datos del catálogo.
// Las páginas y componentes SOLO obtienen productos y categorías a través de estas funciones;
// nunca importan `src/data/products.ts` ni `src/data/categories.ts` directamente. Hoy leen datos
// locales; en la fase 7 se cambia la implementación por consultas a Supabase sin tocar las páginas.

import { categories } from '@/data/categories'
import { products } from '@/data/products'
import { priceRanges } from '@/data/store'
import { slugify } from '@/lib/slug'
import type { Category, Product } from '@/types'

export type ProductSort = 'novedad' | 'precio-asc' | 'precio-desc'

/**
 * Filtros del catálogo. Tallas, marcas y colores van como slug (ver `lib/slug.ts`);
 * precios como `id` de `priceRanges`. Dentro de un filtro las opciones suman (O);
 * entre filtros distintos se cruzan (Y).
 */
export interface ProductFilters {
  /** Slugs de categoría. */
  categories?: string[]
  sizes?: string[]
  brands?: string[]
  colors?: string[]
  prices?: string[]
  /** Solo productos con precio anterior (`compare_at_price`). */
  onSale?: boolean
  /** Texto libre: busca en nombre, marca y descripción. */
  search?: string
  sort?: ProductSort
  limit?: number
}

/** Opción de un filtro: `value` va en la URL, `label` se muestra. */
export interface FacetOption {
  value: string
  label: string
}

/** Opciones disponibles de cada filtro para la vista actual. */
export interface Facets {
  categories: FacetOption[]
  sizes: FacetOption[]
  brands: FacetOption[]
  colors: FacetOption[]
  prices: FacetOption[]
  /** Hay al menos un producto en oferta. */
  onSale: boolean
}

const NO_SIZE = 'Única'
const LETTER_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

const normalize = (text: string) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

/** Plural simple: quita "es" o "s" final en palabras de más de 3 letras ("relojes" -> "reloj"). */
const singular = (word: string) =>
  word.length <= 3 ? word : word.endsWith('es') ? word.slice(0, -2) : word.endsWith('s') ? word.slice(0, -1) : word

/** Texto sin tildes, en minúsculas, en palabras sueltas y en singular. */
const toTerms = (text: string) =>
  normalize(text)
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map(singular)

/** Texto en el que se busca: nombre, marca, descripción, color y categoría. */
const searchText = (p: Product) => {
  const category = categories.find((c) => c.id === p.category_id)?.name ?? ''
  return toTerms(`${p.name} ${p.brand} ${p.description} ${p.color} ${category}`).join(' ')
}

const inRange = (price: number, rangeId: string) => {
  const range = priceRanges.find((r) => r.id === rangeId)
  return !!range && (range.min === undefined || price >= range.min) && (range.max === undefined || price < range.max)
}

/** Aplica los filtros (sin orden ni límite). */
function applyFilters(list: Product[], f: ProductFilters): Product[] {
  if (f.categories?.length) {
    const ids = categories.filter((c) => f.categories!.includes(c.slug)).map((c) => c.id)
    list = list.filter((p) => ids.includes(p.category_id))
  }
  if (f.sizes?.length) list = list.filter((p) => p.variants.some((v) => v.stock > 0 && f.sizes!.includes(slugify(v.size))))
  if (f.brands?.length) list = list.filter((p) => f.brands!.includes(slugify(p.brand)))
  if (f.colors?.length) list = list.filter((p) => f.colors!.includes(slugify(p.color)))
  if (f.prices?.length) list = list.filter((p) => f.prices!.some((id) => inRange(p.price, id)))
  if (f.onSale) list = list.filter((p) => p.compare_at_price !== undefined)
  // Búsqueda: el producto coincide si TODAS las palabras de la consulta aparecen.
  const terms = toTerms(f.search ?? '')
  if (terms.length) {
    list = list.filter((p) => {
      const text = searchText(p)
      return terms.every((t) => text.includes(t))
    })
  }
  return list
}

const active = () => products.filter((p) => p.is_active)

export async function getCategories(): Promise<Category[]> {
  return [...categories].sort((a, b) => a.position - b.position)
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  return categories.find((c) => c.slug === slug) ?? null
}

export async function getProducts(filters: ProductFilters = {}): Promise<Product[]> {
  let list = applyFilters(active(), filters)

  if (filters.sort === 'novedad') list = [...list].sort((a, b) => b.created_at.localeCompare(a.created_at))
  if (filters.sort === 'precio-asc') list = [...list].sort((a, b) => a.price - b.price)
  if (filters.sort === 'precio-desc') list = [...list].sort((a, b) => b.price - a.price)

  return filters.limit ? list.slice(0, filters.limit) : list
}

/**
 * Opciones de cada filtro. Cada filtro se calcula con todos los demás filtros activos
 * excepto el propio: si se elige la talla M, siguen apareciendo las demás tallas.
 * Los rangos de precio sin productos no se incluyen. Las opciones ya seleccionadas siempre
 * aparecen (aunque no tengan productos) para que se puedan desmarcar.
 */
export async function getFacets(filters: ProductFilters = {}): Promise<Facets> {
  const base = active()
  const without = (key: keyof ProductFilters) => applyFilters(base, { ...filters, [key]: undefined })

  const uniq = (labels: string[]) =>
    [...new Map(labels.map((l) => [slugify(l), l])).entries()].map(([value, label]) => ({ value, label }))

  const sizeOrder = (a: FacetOption, b: FacetOption) => {
    const [ia, ib] = [LETTER_SIZES.indexOf(a.label), LETTER_SIZES.indexOf(b.label)]
    if (ia !== -1 || ib !== -1) return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib)
    return Number(a.label) - Number(b.label)
  }
  const byLabel = (a: FacetOption, b: FacetOption) => a.label.localeCompare(b.label, 'es')

  const forCategories = without('categories')
  const presentCategoryIds = new Set(forCategories.map((p) => p.category_id))

  const forSizes = without('sizes')
  const sizes = forSizes.flatMap((p) => p.variants.filter((v) => v.stock > 0 && v.size !== NO_SIZE).map((v) => v.size))

  const forPrices = without('prices')

  // Todas las opciones posibles, para mostrar con su nombre las seleccionadas sin productos.
  const all = {
    categories: (await getCategories()).map((c) => ({ value: c.slug, label: c.name })),
    sizes: uniq(base.flatMap((p) => p.variants.map((v) => v.size))),
    brands: uniq(base.map((p) => p.brand)),
    colors: uniq(base.map((p) => p.color)),
    prices: priceRanges.map((r) => ({ value: r.id, label: r.label })),
  }
  const keepSelected = (key: keyof typeof all, options: FacetOption[]) => {
    const missing = (filters[key] ?? [])
      .filter((v) => !options.some((o) => o.value === v))
      .map((v) => all[key].find((o) => o.value === v))
      .filter((o): o is FacetOption => !!o)
    return [...options, ...missing]
  }

  return {
    categories: keepSelected('categories', all.categories.filter((o) => presentCategoryIds.has(categories.find((c) => c.slug === o.value)!.id))),
    sizes: keepSelected('sizes', uniq(sizes)).sort(sizeOrder),
    brands: keepSelected('brands', uniq(without('brands').map((p) => p.brand))).sort(byLabel),
    colors: keepSelected('colors', uniq(without('colors').map((p) => p.color))).sort(byLabel),
    prices: keepSelected('prices', all.prices.filter((o) => forPrices.some((p) => inRange(p.price, o.value))))
      .sort((a, b) => all.prices.indexOf(a) - all.prices.indexOf(b)),
    onSale: !!filters.onSale || without('onSale').some((p) => p.compare_at_price !== undefined),
  }
}

/** Todos los productos, activos e inactivos (para el panel de administración). */
export async function getAllProducts(): Promise<Product[]> {
  return products
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return products.find((p) => p.slug === slug && p.is_active) ?? null
}

/**
 * Productos relacionados: primero de la misma categoría; si no alcanzan,
 * se completa con novedades de otras categorías. Nunca incluye el producto actual.
 */
export async function getRelatedProducts(id: string, limit = 4): Promise<Product[]> {
  const product = products.find((p) => p.id === id)
  if (!product) return []
  const others = (await getProducts({ sort: 'novedad' })).filter((p) => p.id !== id)
  const same = others.filter((p) => p.category_id === product.category_id)
  const rest = others.filter((p) => p.category_id !== product.category_id)
  return [...same, ...rest].slice(0, limit)
}
