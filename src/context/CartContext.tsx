'use client'

import { createContext, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from 'react'
import type { CartItem, Product, Variant } from '@/types'

interface CartState {
  items: CartItem[]
  count: number
  total: number
  /** El carrito ya se leyó de localStorage (antes de eso `items` está vacío). */
  ready: boolean
  isOpen: boolean
  open: () => void
  close: () => void
  add: (product: Product, variant: Variant) => void
  setQty: (variantId: string, qty: number) => void
  remove: (variantId: string) => void
  clear: () => void
}

const CartContext = createContext<CartState | null>(null)

const STORAGE_KEY = 'salas-store:carrito:v1'

/** Copia los datos del producto que necesita el carrito (y luego el pedido). */
const toCartItem = (product: Product, variant: Variant): CartItem => ({
  variant_id: variant.id,
  product_id: product.id,
  slug: product.slug,
  name: product.name,
  price: product.price,
  size: variant.size,
  image: product.images[0]?.url,
  art: product.art,
  stock: variant.stock,
  qty: 1,
})

const isCartItem = (v: unknown): v is CartItem => {
  const i = v as CartItem
  return (
    !!i && typeof i === 'object' &&
    typeof i.variant_id === 'string' && typeof i.product_id === 'string' && typeof i.slug === 'string' &&
    typeof i.name === 'string' && typeof i.size === 'string' &&
    Number.isInteger(i.price) && Number.isInteger(i.stock) && Number.isInteger(i.qty) && i.qty > 0 &&
    !!i.art && typeof i.art.kind === 'string'
  )
}

/** Lee el carrito guardado; descarta lo que no tenga la forma esperada. */
const parse = (raw: string | null): CartItem[] => {
  try {
    const data: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(data) ? data.filter(isCartItem).map((i) => ({ ...i, qty: Math.min(i.qty, Math.max(i.stock, 1)) })) : []
  } catch {
    return []
  }
}

// ── Carrito guardado en localStorage ─────────────────────────────────────────────
// Se lee con useSyncExternalStore: en el servidor y durante la hidratación el carrito está
// vacío (`ready` = false) y justo después se muestra lo guardado, sin diferencias de HTML.

const EMPTY: CartItem[] = []
const listeners = new Set<() => void>()
/** Copia en memoria por si localStorage no está disponible (modo privado, sin espacio). */
let memoryRaw: string | null = null
let cachedRaw: string | null | undefined
let cachedItems: CartItem[] = EMPTY

const readRaw = () => {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return memoryRaw
  }
}

/** Devuelve siempre el mismo arreglo mientras lo guardado no cambie. */
const readItems = () => {
  const raw = readRaw()
  if (raw !== cachedRaw) {
    cachedRaw = raw
    cachedItems = parse(raw)
  }
  return cachedItems
}

const writeItems = (items: CartItem[]) => {
  memoryRaw = JSON.stringify(items)
  try {
    localStorage.setItem(STORAGE_KEY, memoryRaw)
  } catch {
    // Sigue funcionando en memoria.
  }
  listeners.forEach((l) => l())
}

const subscribe = (onChange: () => void) => {
  listeners.add(onChange)
  // Otra pestaña cambió el carrito.
  const onStorage = (e: StorageEvent) => e.key === STORAGE_KEY && onChange()
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(onChange)
    window.removeEventListener('storage', onStorage)
  }
}

const noopSubscribe = () => () => {}

/** Cambia el carrito a partir del estado guardado más reciente. */
const setItems = (update: (prev: CartItem[]) => CartItem[]) => writeItems(update(readItems()))

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribe, readItems, () => EMPTY)
  const ready = useSyncExternalStore(noopSubscribe, () => true, () => false)
  const [isOpen, setIsOpen] = useState(false)

  const value = useMemo<CartState>(() => {
    const add = (product: Product, variant: Variant) => {
      if (variant.stock <= 0) return
      setItems((prev) => {
        const found = prev.find((i) => i.variant_id === variant.id)
        if (!found) return [...prev, toCartItem(product, variant)]
        return prev.map((i) => (i === found ? { ...i, stock: variant.stock, qty: Math.min(i.qty + 1, variant.stock) } : i))
      })
      setIsOpen(true)
    }
    const remove = (variantId: string) => setItems((prev) => prev.filter((i) => i.variant_id !== variantId))
    const setQty = (variantId: string, qty: number) =>
      qty <= 0
        ? remove(variantId)
        : setItems((prev) => prev.map((i) => (i.variant_id === variantId ? { ...i, qty: Math.min(qty, i.stock) } : i)))

    return {
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      total: items.reduce((n, i) => n + i.qty * i.price, 0),
      ready,
      isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      add,
      setQty,
      remove,
      clear: () => setItems(() => []),
    }
  }, [items, ready, isOpen])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart debe usarse dentro de <CartProvider>')
  return ctx
}
