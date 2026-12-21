'use client'

import { useMemo, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { AlertTriangle, MessageCircle } from 'lucide-react'
import CartLine from '@/components/CartLine'
import OrderTotals from '@/components/OrderTotals'
import { store, whatsappLink } from '@/data/store'
import { isPickup, LAST_ORDER_KEY, orderMessage, paymentLabel, type Order } from '@/lib/order'

const noopSubscribe = () => () => {}

const readLastOrder = () => {
  try {
    return sessionStorage.getItem(LAST_ORDER_KEY) ?? ''
  } catch {
    return ''
  }
}

/** Página /pedido-confirmado: lee el último pedido de sessionStorage. */
export default function OrderConfirmation() {
  // null en el servidor y durante la hidratación ("Cargando…"); luego el texto guardado ('' si no hay).
  const raw = useSyncExternalStore(noopSubscribe, readLastOrder, () => null)
  // undefined = leyendo; null = no hay pedido reciente.
  const order = useMemo<Order | null | undefined>(() => {
    if (raw === null) return undefined
    try {
      const data = raw ? (JSON.parse(raw) as Order) : null
      const valid =
        !!data && typeof data.number === 'string' && Array.isArray(data.items) &&
        typeof data.customer?.firstName === 'string' && typeof data.totals?.total === 'number'
      return valid ? data : null
    } catch {
      return null
    }
  }, [raw])

  if (order === undefined) return <p className="py-32 text-center text-smoke" role="status">Cargando…</p>

  if (!order) {
    return (
      <section className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-display text-5xl">NO HAY UN PEDIDO RECIENTE</h1>
        <p className="mt-3 text-smoke">Cuando confirmes una compra, verás aquí el resumen.</p>
        <Link href="/tienda" className="mt-8 inline-flex h-12 items-center rounded-full bg-ink px-6 font-bold text-bone transition hover:bg-blood">
          Ir a la tienda
        </Link>
      </section>
    )
  }

  const c = order.customer
  const pickup = isPickup(order.totals)
  return (
    <section className="mx-auto max-w-3xl px-4 pb-20 pt-12 sm:px-6 lg:pb-28">
      <p className="text-sm font-bold text-blood">Pedido {order.number}</p>
      <h1 className="mt-2 font-display text-5xl leading-[0.95] sm:text-6xl">¡CASI LISTO!</h1>

      {/* El pedido solo llega a la tienda cuando el cliente lo envía por WhatsApp. */}
      <div role="status" className="mt-6 flex items-start gap-3 rounded-2xl border-2 border-blood bg-blood/10 px-5 py-4">
        <AlertTriangle size={22} className="mt-0.5 shrink-0 text-blood" aria-hidden="true" />
        <p className="text-[17px] font-bold leading-snug">
          Tu pedido aún no ha llegado a la tienda. Envíalo por WhatsApp para confirmarlo.
        </p>
      </div>

      <a
        href={whatsappLink(orderMessage(order.items, order))}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 flex h-16 w-full items-center justify-center gap-2 rounded-full bg-[#25d366] px-6 text-lg font-extrabold text-ink shadow-lg transition hover:brightness-95"
      >
        <MessageCircle size={22} aria-hidden="true" /> Enviar pedido por WhatsApp
      </a>
      <p className="mt-3 text-center text-sm text-smoke">
        Te confirmamos disponibilidad, pago y {pickup ? 'cuándo puedes recogerlo' : 'tiempo de entrega'}.
      </p>

      <p className="mt-6 rounded-xl bg-sand/60 px-4 py-3 text-sm">
        <b>Demostración:</b> este pedido no se guardó en ningún sistema y no se realizó ningún cobro.
      </p>

      <div className="mt-12 grid gap-8 sm:grid-cols-2">
        <div>
          <h2 className="mb-3 font-display text-2xl">{pickup ? 'RECOGER EN TIENDA' : 'ENVÍO'}</h2>
          {pickup ? (
            <p className="text-[15px] leading-relaxed">
              {c.firstName} {c.lastName}<br />
              {store.pickupAddress}<br />
              <span className="text-smoke">{store.pickupHours}</span><br />
              Cel. {c.phone}
            </p>
          ) : (
            <p className="text-[15px] leading-relaxed">
              {c.firstName} {c.lastName}<br />
              {c.address}{c.neighborhood && `, ${c.neighborhood}`}<br />
              {c.city}, {c.department}<br />
              Cel. {c.phone}
              {c.notes && <><br /><span className="text-smoke">{c.notes}</span></>}
            </p>
          )}
        </div>
        <div>
          <h2 className="mb-3 font-display text-2xl">PAGO</h2>
          <p className="text-[15px]">{paymentLabel(order.payment)}</p>
          <p className="mt-1 text-sm text-smoke">Correo: {c.email}</p>
        </div>
      </div>

      <div className="mt-12 rounded-3xl bg-sand/60 p-6">
        <h2 className="font-display text-2xl">PRODUCTOS</h2>
        <ul className="divide-y divide-ink/10">
          {order.items.map((item) => <CartLine key={item.variant_id} item={item} readOnly />)}
        </ul>
        <div className="mt-4 border-t border-ink/10 pt-5">
          <OrderTotals totals={order.totals} />
        </div>
      </div>

      <div className="mt-10 text-center">
        <Link href="/tienda" className="inline-flex h-12 items-center rounded-full border-2 border-ink px-6 font-bold transition hover:bg-ink hover:text-bone">
          Seguir comprando
        </Link>
      </div>
    </section>
  )
}
