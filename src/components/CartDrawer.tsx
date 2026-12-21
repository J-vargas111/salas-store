'use client'

import { useEffect } from 'react'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import ProductArt from '@/components/ProductArt'
import { useCart } from '@/context/CartContext'
import { formatCOP } from '@/lib/format'
import { store } from '@/data/store'

export default function CartDrawer() {
  const { items, isOpen, close, total, count, setQty, remove } = useCart()
  const missing = Math.max(0, store.freeShippingFrom - total)
  const progress = Math.min(100, (total / store.freeShippingFrom) * 100)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [close])

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`} aria-hidden={!isOpen}>
      <div className={`absolute inset-0 bg-ink/50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`} onClick={close} />
      <aside
        role="dialog"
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
              {items.map(({ variant_id, name, price, art, image, qty, size }) => (
                <li key={variant_id} className="flex gap-4 py-5">
                  <div className="grid h-24 w-20 shrink-0 place-items-center overflow-hidden rounded-xl" style={{ backgroundColor: art.bg }}>
                    {image ? (
                      // eslint-disable-next-line @next/next/no-img-element -- las fotos reales llegan en una fase posterior
                      <img src={image} alt={name} className="h-full w-full object-cover" />
                    ) : (
                      <ProductArt kind={art.kind} color={art.color} className="w-[85%]" />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold leading-snug">{name}</p>
                        {size !== 'Única' && <p className="text-xs text-smoke">Talla {size}</p>}
                      </div>
                      <button onClick={() => remove(variant_id)} className="grid h-9 w-9 shrink-0 place-items-center text-smoke hover:text-blood" aria-label="Eliminar">
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-ink/15">
                        <button onClick={() => setQty(variant_id, qty - 1)} className="grid h-9 w-9 place-items-center" aria-label="Restar uno"><Minus size={14} /></button>
                        <span className="w-6 text-center text-sm font-bold">{qty}</span>
                        <button onClick={() => setQty(variant_id, qty + 1)} className="grid h-9 w-9 place-items-center" aria-label="Sumar uno"><Plus size={14} /></button>
                      </div>
                      <p className="font-extrabold">{formatCOP(price * qty)}</p>
                    </div>
                  </div>
                </li>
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
            {/* TODO: conectar con pasarela de pago (Wompi, Mercado Pago, etc.) */}
            <button className="h-14 w-full rounded-full bg-ink font-bold text-bone transition hover:bg-blood">
              Finalizar compra
            </button>
            <p className="mt-3 text-center text-xs text-smoke">Impuestos incluidos · envío calculado al pagar</p>
          </footer>
        )}
      </aside>
    </div>
  )
}
