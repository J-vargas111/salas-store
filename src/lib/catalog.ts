// Capa de datos del catálogo.
// Las páginas y componentes SOLO obtienen productos y categorías a través de estas funciones;
// nunca importan `src/data/` directamente. Hoy leen datos locales; en la fase 7 se cambia
// la implementación por consultas a Supabase sin tocar las páginas.

import { categories } from '../data/categories'
import { products } from '../data/products'
import type { Category, Product } from '../types'

export type ProductSort = 'novedad' | 'precio-asc' | 'precio-desc'

export interface ProductFilters {
  /** Slug de la categoría. */
  category?: string
  sizes?: string[]
  brands?: string[]
  colors?: string[]
  minPrice?: number
  maxPrice?: number
  /** Texto libre: busca en nombre, marca y descripción. */
  search?: string
  sort?: ProductSort
  limit?: number
}

const normalize = (text: string) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export async function getCategories(): Promise<Category[]> {
  return [...categories].sort((a, b) => a.position - b.position)
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  return categories.find((c) => c.slug === slug) ?? null
}

export async function getProducts(filters: ProductFilters = {}): Promise<Product[]> {
  const { category, sizes, brands, colors, minPrice, maxPrice, search, sort, limit } = filters
  let list = products.filter((p) => p.is_active)

  if (category) {
    const cat = await getCategoryBySlug(category)
    list = cat ? list.filter((p) => p.category_id === cat.id) : []
  }
  if (sizes?.length) list = list.filter((p) => p.variants.some((v) => sizes.includes(v.size) && v.stock > 0))
  if (brands?.length) list = list.filter((p) => brands.includes(p.brand))
  if (colors?.length) list = list.filter((p) => colors.includes(p.color))
  if (minPrice !== undefined) list = list.filter((p) => p.price >= minPrice)
  if (maxPrice !== undefined) list = list.filter((p) => p.price <= maxPrice)
  if (search?.trim()) {
    const q = normalize(search.trim())
    list = list.filter((p) => normalize(`${p.name} ${p.brand} ${p.description}`).includes(q))
  }

  if (sort === 'novedad') list = [...list].sort((a, b) => b.created_at.localeCompare(a.created_at))
  if (sort === 'precio-asc') list = [...list].sort((a, b) => a.price - b.price)
  if (sort === 'precio-desc') list = [...list].sort((a, b) => b.price - a.price)

  return limit ? list.slice(0, limit) : list
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return products.find((p) => p.slug === slug && p.is_active) ?? null
}

/** Productos de la misma categoría, sin incluir el producto actual. */
export async function getRelatedProducts(id: string, limit = 4): Promise<Product[]> {
  const product = products.find((p) => p.id === id)
  if (!product) return []
  return products
    .filter((p) => p.is_active && p.id !== id && p.category_id === product.category_id)
    .slice(0, limit)
}
