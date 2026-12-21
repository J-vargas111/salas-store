'use client'

import Link from 'next/link'
import { ArrowRight, ShoppingBag } from 'lucide-react'
import CartLine from '@/components/CartLine'
import OrderTotals from '@/components/OrderTotals'
import ProductCard from '@/components/ProductCard'
import { useCart } from '@/context/CartContext'
import { whatsappLink } from '@/data/store'
import { orderMessage, orderTotals } from '@/lib/order'
import type { Product } from '@/types'

/** Página /carrito. */
export default function CartView({ suggestions }: { suggestions: Product[] }) {
  const { items, count, ready } = useCart()

  return (
    <section className="mx-auto max-w-[1320px] px-4 pb-20 pt-10 sm:px-6 lg:pb-28 lg:pt-14">
      <h1 className="font-display text-5xl leading-none sm:text-6xl lg:text-7xl">
        TU CARRITO {ready && count > 0 && <span className="text-smoke">({count})</span>}
      </h1>

      {!ready ? (
        <p className="py-20 text-center text-smoke" role="status">Cargando tu carrito…</p>
      ) : items.length === 0 ? (
        <div>
          <div className="mt-10 flex flex-col items-center rounded-3xl bg-sand/60 px-6 py-14 text-center">
            <span className="grid h-20 w-20 place-items-center rounded-full bg-bone"><ShoppingBag size={30} /></span>
            <p className="mt-5 text-lg font-bold">Tu carrito está vacío</p>
            <p className="mt-1 text-smoke">Agrega algo que te guste.</p>
            <Link href="/tienda" className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 font-bold text-bone transition hover:bg-blood">
              Ir a la tienda <ArrowRight size={16} />
            </Link>
          </div>
          {suggestions.length > 0 && (
            <>
              <p className="mb-6 mt-14 text-sm font-bold text-blood">Te puede interesar</p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
                {suggestions.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_400px]">
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {items.map((item) => <CartLine key={item.variant_id} item={item} />)}
          </ul>

          <aside className="rounded-3xl bg-sand/60 p-6 lg:sticky lg:top-28" aria-label="Resumen del carrito">
            <h2 className="mb-5 font-display text-3xl">RESUMEN</h2>
            <OrderTotals totals={orderTotals(items)} />
            <Link
              href="/checkout"
              className="mt-6 flex h-14 items-center justify-center gap-2 rounded-full bg-ink font-bold text-bone transition hover:bg-blood"
            >
              Continuar al pago <ArrowRight size={18} />
            </Link>
            <a
              href={whatsappLink(orderMessage(items))}
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex h-14 items-center justify-center rounded-full border-2 border-ink font-bold transition hover:bg-ink hover:text-bone"
            >
              Pedir por WhatsApp
            </a>
            <Link href="/tienda" className="mt-2 flex min-h-11 items-center justify-center text-sm font-bold underline underline-offset-4 hover:text-blood">
              Seguir comprando
            </Link>
          </aside>
        </div>
      )}
    </section>
  )
}
