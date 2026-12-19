import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { CartItem, Product } from '../types'

interface CartState {
  items: CartItem[]
  count: number
  total: number
  isOpen: boolean
  open: () => void
  close: () => void
  add: (product: Product, size?: string) => void
  setQty: (id: string, size: string | undefined, qty: number) => void
  remove: (id: string, size?: string) => void
}

const CartContext = createContext<CartState | null>(null)

const same = (item: CartItem, id: string, size?: string) =>
  item.product.id === id && item.size === size

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isOpen, setIsOpen] = useState(false)

  const value = useMemo<CartState>(() => {
    const add = (product: Product, size?: string) => {
      setItems((prev) => {
        const found = prev.find((i) => same(i, product.id, size))
        if (found) return prev.map((i) => (i === found ? { ...i, qty: i.qty + 1 } : i))
        return [...prev, { product, qty: 1, size }]
      })
      setIsOpen(true)
    }
    const remove = (id: string, size?: string) =>
      setItems((prev) => prev.filter((i) => !same(i, id, size)))
    const setQty = (id: string, size: string | undefined, qty: number) =>
      qty <= 0
        ? remove(id, size)
        : setItems((prev) => prev.map((i) => (same(i, id, size) ? { ...i, qty } : i)))

    return {
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      total: items.reduce((n, i) => n + i.qty * i.product.price, 0),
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

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart debe usarse dentro de <CartProvider>')
  return ctx
}
