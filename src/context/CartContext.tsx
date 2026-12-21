'use client'

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { CartItem, Product, Variant } from '../types'

interface CartState {
  items: CartItem[]
  count: number
  total: number
  isOpen: boolean
  open: () => void
  close: () => void
  add: (product: Product, variant: Variant) => void
  setQty: (variantId: string, qty: number) => void
  remove: (variantId: string) => void
}

const CartContext = createContext<CartState | null>(null)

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
  qty: 1,
})

// El carrito vive en memoria. La persistencia en localStorage llega en la fase 4.
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isOpen, setIsOpen] = useState(false)

  const value = useMemo<CartState>(() => {
    const add = (product: Product, variant: Variant) => {
      setItems((prev) => {
        const found = prev.find((i) => i.variant_id === variant.id)
        if (found) return prev.map((i) => (i === found ? { ...i, qty: i.qty + 1 } : i))
        return [...prev, toCartItem(product, variant)]
      })
      setIsOpen(true)
    }
    const remove = (variantId: string) =>
      setItems((prev) => prev.filter((i) => i.variant_id !== variantId))
    const setQty = (variantId: string, qty: number) =>
      qty <= 0
        ? remove(variantId)
        : setItems((prev) => prev.map((i) => (i.variant_id === variantId ? { ...i, qty } : i)))

    return {
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      total: items.reduce((n, i) => n + i.qty * i.price, 0),
      isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      add,
      setQty,
      remove,
    }
  }, [items, isOpen])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart debe usarse dentro de <CartProvider>')
  return ctx
}
