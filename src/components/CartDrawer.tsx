'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { ShoppingBag, X } from 'lucide-react'
import CartLine from '@/components/CartLine'
import { useCart } from '@/context/CartContext'
import { formatCOP } from '@/lib/format'
import { store } from '@/data/store'
import { useModal } from '@/lib/use-modal'
import { useScrollLock } from '@/lib/use-scroll-lock'

export default function CartDrawer() {
  const { items, isOpen, close, total, count } = useCart()
  const missing = Math.max(0, store.freeShippingFrom - total)
  const progress = Math.min(100, (total / store.freeShippingFrom) * 100)

  const panel = useRef<HTMLElement>(null)
  useModal(panel, isOpen, close)
  useScrollLock(isOpen)

  return (
    // inert: cerrado no se puede enfocar ni lo leen los lectores de pantalla.
    <div className={`fixed inset-0 z-50 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`} inert={!isOpen}>
      <div className={`absolute inset-0 bg-ink/50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`} onClick={close} aria-hidden="true" />
      <aside
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Carrito de compras"
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-bone transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <header className="flex h-[72px] items-center justify-between border-b border-ink/10 px-5">
          <h2 className="font-display text-3xl">TU CARRITO <span className="text-smoke">({count})</span></h2>
          <button onClick={close} className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/5" aria-label="Cerrar carrito">
            <X size={22} />
          </button>
        </header>

        {items.length > 0 && (
          <div className="border-b border-ink/10 px-5 py-4">
            <p className="text-sm">
              {missing > 0 ? (
                <>Te faltan <b>{formatCOP(missing)}</b> para el envío gratis</>
              ) : (
                <b>¡Tienes envío gratis! 🎉</b>
              )}
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/10">
              <div className="h-full rounded-full bg-blood transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span className="grid h-20 w-20 place-items-center rounded-full bg-ink/5"><ShoppingBag size={30} /></span>
              <p className="mt-5 font-bold">Tu carrito está vacío</p>
              <p className="mt-1 text-sm text-smoke">Agrega algo que te guste.</p>
              <button onClick={close} className="mt-6 h-12 rounded-full bg-ink px-6 font-bold text-bone hover:bg-blood">
                Seguir comprando
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-ink/10">
              {items.map((item) => (
                <CartLine key={item.variant_id} item={item} onNavigate={close} />
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <footer className="border-t border-ink/10 p-5">
            <div className="mb-4 flex items-baseline justify-between">
              <span className="text-smoke">Subtotal</span>
              <span className="font-display text-3xl">{formatCOP(total)}</span>
            </div>
            <Link
              href="/checkout"
              onClick={close}
              className="flex h-14 w-full items-center justify-center rounded-full bg-ink font-bold text-bone transition hover:bg-blood"
            >
              Finalizar compra
            </Link>
            <Link
              href="/carrito"
              onClick={close}
              className="mt-2 flex h-12 w-full items-center justify-center rounded-full font-bold underline underline-offset-4 hover:text-blood"
            >
              Ver carrito
            </Link>
            <p className="mt-2 text-center text-xs text-smoke">Impuestos incluidos · envío calculado al pagar</p>
          </footer>
        )}
      </aside>
    </div>
  )
}
