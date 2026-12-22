'use client'

// Productos del panel de demo: arrancan con el catálogo (que llega del servidor) y los cambios
// se guardan encima en localStorage. La tienda no los ve (ver DECISIONES, fase admin).

import { createLocalStore } from '@/lib/admin/storage'
import { deletePhotos, isStoredPhoto, prunePhotos } from '@/lib/admin/photos'
import { slugify } from '@/lib/slug'
import type { Product } from '@/types'

export const PRODUCTS_KEY = 'salas-store:admin:productos:v1'

const isProduct = (p: unknown): p is Product =>
  !!p && typeof p === 'object' && typeof (p as Product).id === 'string' && typeof (p as Product).name === 'string' &&
  Array.isArray((p as Product).variants) && Array.isArray((p as Product).images)

const store = createLocalStore<Product[]>(PRODUCTS_KEY, (data) => (Array.isArray(data) && data.every(isProduct) ? data : null))

/** Lista de productos del panel. `seed` es el catálogo inicial (desde el servidor). */
export function useAdminProducts(seed: Product[]) {
  const saved = store.useValue()
  return saved ?? seed
}

/** Crea o actualiza un producto. Borra de IndexedDB las fotos que se quitaron. Puede lanzar StorageFullError. */
export function saveProduct(seed: Product[], product: Product) {
  const list = store.read() ?? seed
  const previous = list.find((p) => p.id === product.id)
  const next = previous ? list.map((p) => (p.id === product.id ? product : p)) : [product, ...list]
  store.write(next)
  if (previous) {
    const kept = new Set(product.images.map((i) => i.url))
    void deletePhotos(previous.images.map((i) => i.url).filter((url) => isStoredPhoto(url) && !kept.has(url)))
  }
}

/** Cambia el stock de una variante (inventario). */
export function setVariantStock(seed: Product[], productId: string, variantId: string, stock: number) {
  const list = store.read() ?? seed
  store.write(
    list.map((p) =>
      p.id === productId ? { ...p, variants: p.variants.map((v) => (v.id === variantId ? { ...v, stock: Math.max(0, Math.round(stock)) } : v)) } : p,
    ),
  )
}

export function deleteProduct(seed: Product[], productId: string) {
  const list = store.read() ?? seed
  const product = list.find((p) => p.id === productId)
  store.write(list.filter((p) => p.id !== productId))
  if (product) void deletePhotos(product.images.map((i) => i.url).filter(isStoredPhoto))
}

/** Slug único a partir del nombre: si ya existe, agrega -2, -3… Solo se usa al crear. */
export function uniqueSlug(name: string, products: Product[]) {
  const base = slugify(name) || 'producto'
  const taken = new Set(products.map((p) => p.slug))
  if (!taken.has(base)) return base
  let n = 2
  while (taken.has(`${base}-${n}`)) n++
  return `${base}-${n}`
}

export const clearProducts = () => store.write(null)

let pruned = false
/**
 * Borra de IndexedDB las fotos que no usa ningún producto guardado (por ejemplo, las que se subieron
 * en un formulario que no se guardó). Corre una vez por carga del panel. El catálogo de ejemplo no
 * usa fotos de IndexedDB, así que sin productos guardados no se conserva ninguna.
 */
export function pruneOrphanPhotos() {
  if (pruned) return
  pruned = true
  const saved = store.read()
  // Si hay productos guardados pero no se pueden leer (JSON dañado o con otra forma), no se borra
  // nada: sin la lista no se sabe qué fotos están en uso.
  let raw: string | null = null
  try {
    raw = localStorage.getItem(PRODUCTS_KEY)
  } catch {
    return
  }
  if (raw !== null && saved === null) return
  const refs = (saved ?? []).flatMap((p) => p.images.map((i) => i.url))
  void prunePhotos(refs)
}
