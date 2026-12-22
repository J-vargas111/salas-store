'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, MessageCircle } from 'lucide-react'
import OrderStatusSelect from '@/components/admin/OrderStatusSelect'
import OrderTotals from '@/components/OrderTotals'
import PageHeader from '@/components/admin/PageHeader'
import ProductArt from '@/components/ProductArt'
import { store } from '@/data/store'
import { useAdminOrders } from '@/lib/admin/orders'
import { formatDate } from '@/lib/admin/format'
import { useHydrated } from '@/lib/admin/storage'
import type { SeedOrder } from '@/lib/admin/seed'
import { formatCOP } from '@/lib/format'
import { isPickup, paymentLabel } from '@/lib/order'

/** /admin/pedidos/[numero]: cliente (sin documento), entrega, pago, productos, totales y estado. */
export default function OrderDetail({ seedOrders, number }: { seedOrders: SeedOrder[]; number: string }) {
  const ready = useHydrated()
  const orders = useAdminOrders(seedOrders)
  const [error, setError] = useState('')
  if (!ready) return <p className="py-24 text-center text-smoke" role="status">Cargando…</p>

  const order = orders.find((o) => o.number === number)
  if (!order) {
    return (
      <div className="rounded-2xl border border-ink/10 bg-white px-5 py-16 text-center">
        <h1 className="font-display text-4xl">PEDIDO NO ENCONTRADO</h1>
        <p className="mt-2 text-smoke">Puede que se hayan restablecido los datos de demo.</p>
        <Link href="/admin/pedidos" className="mt-6 inline-flex h-11 items-center rounded-full bg-ink px-5 font-bold text-bone">Volver a pedidos</Link>
      </div>
    )
  }

  const c = order.customer
  const pickup = isPickup(order.totals)
  const waText = encodeURIComponent(`Hola ${c.firstName}, te escribimos de ${store.name} por tu pedido ${order.number}.`)

  return (
    <>
      <Link href="/admin/pedidos" className="mb-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-smoke hover:text-ink">
        <ArrowLeft size={16} aria-hidden="true" /> Pedidos
      </Link>
      <PageHeader
        title={`Pedido ${order.number}`}
        description={formatDate(order.created_at)}
        actions={<OrderStatusSelect order={order} onError={setError} />}
      />
      {error && <p role="alert" className="mb-4 rounded-xl bg-blood/10 px-4 py-3 text-sm font-semibold text-blood">{error}</p>}

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
        <section className="rounded-2xl border border-ink/10 bg-white p-5 sm:p-6" aria-labelledby="productos">
          <h2 id="productos" className="mb-2 font-extrabold">Productos</h2>
          <ul className="divide-y divide-ink/10">
            {order.items.map((i) => (
              <li key={i.variant_id} className="flex items-center gap-4 py-4">
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg" style={{ backgroundColor: i.art.bg }}>
                  {i.image ? <Image src={i.image} alt={i.name} fill sizes="64px" className="object-cover" /> : <ProductArt kind={i.art.kind} color={i.art.color} className="absolute inset-[12%]" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{i.name}</span>
                  <span className="block text-sm text-smoke">{i.size === 'Única' ? 'Talla única' : `Talla ${i.size}`} · {i.qty} × {formatCOP(i.price)}</span>
                </span>
                <span className="font-bold">{formatCOP(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-2 border-t border-ink/10 pt-4">
            <OrderTotals totals={order.totals} />
          </div>
        </section>

        <div className="space-y-6">
          <section className="rounded-2xl border border-ink/10 bg-white p-5" aria-labelledby="cliente">
            <h2 id="cliente" className="mb-3 font-extrabold">Cliente</h2>
            <p className="text-[15px] leading-relaxed">
              {c.firstName} {c.lastName}<br />
              <a href={`mailto:${c.email}`} className="underline-offset-2 hover:underline">{c.email}</a><br />
              Cel. {c.phone}
            </p>
            <a
              href={`https://wa.me/57${c.phone}?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex h-11 items-center justify-center gap-2 rounded-full border-2 border-ink/15 font-bold transition hover:border-ink"
            >
              <MessageCircle size={17} aria-hidden="true" /> Escribir por WhatsApp
            </a>
            <p className="mt-3 text-xs text-smoke">El número de documento no se guarda en el panel de demo.</p>
          </section>

          <section className="rounded-2xl border border-ink/10 bg-white p-5" aria-labelledby="entrega">
            <h2 id="entrega" className="mb-3 font-extrabold">{pickup ? 'Recoger en tienda' : 'Envío a domicilio'}</h2>
            {pickup ? (
              <p className="text-[15px] leading-relaxed">{store.pickupAddress}<br /><span className="text-smoke">{store.pickupHours}</span></p>
            ) : (
              <p className="text-[15px] leading-relaxed">
                {c.address}{c.neighborhood && `, ${c.neighborhood}`}<br />
                {c.city}, {c.department}
                {c.notes && <><br /><span className="text-smoke">Indicaciones: {c.notes}</span></>}
              </p>
            )}
          </section>

          <section className="rounded-2xl border border-ink/10 bg-white p-5" aria-labelledby="pago">
            <h2 id="pago" className="mb-3 font-extrabold">Pago</h2>
            <p className="text-[15px]">{paymentLabel(order.payment)}</p>
          </section>
        </div>
      </div>
    </>
  )
}
