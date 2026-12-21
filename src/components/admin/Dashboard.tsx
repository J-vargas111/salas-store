'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AlertTriangle, ArrowRight } from 'lucide-react'
import PageHeader from '@/components/admin/PageHeader'
import ProductThumb from '@/components/admin/ProductThumb'
import { StatusBadge, StockBadge } from '@/components/admin/Badges'
import { alertVariants, stockLevel, useThreshold } from '@/lib/admin/inventory'
import { statusLabel, useAdminOrders } from '@/lib/admin/orders'
import { useAdminProducts } from '@/lib/admin/products'
import { useHydrated } from '@/lib/admin/storage'
import type { SeedOrder } from '@/lib/admin/seed'
import { formatCOP } from '@/lib/format'
import { formatDate } from '@/lib/admin/format'
import type { Product } from '@/types'

interface Props {
  seedProducts: Product[]
  seedOrders: SeedOrder[]
}

/** /admin: resumen con ventas del mes, pedidos pendientes, productos activos y alertas de stock. */
export default function Dashboard({ seedProducts, seedOrders }: Props) {
  const ready = useHydrated()
  const products = useAdminProducts(seedProducts)
  const orders = useAdminOrders(seedOrders)
  const threshold = useThreshold()
  // Fecha de referencia fija durante la visita (para "ventas del mes").
  const [now] = useState(() => new Date())

  if (!ready) return <p className="py-24 text-center text-smoke" role="status">Cargando…</p>

  const monthOrders = orders.filter((o) => {
    const d = new Date(o.created_at)
    return o.status !== 'cancelado' && d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()
  })
  const sales = monthOrders.reduce((n, o) => n + o.totals.total, 0)
  const pending = orders.filter((o) => o.status === 'pendiente')
  const alerts = products.flatMap((p) => alertVariants(p, threshold).map((v) => ({ p, v })))
  const soldOut = alerts.filter(({ v }) => v.stock <= 0).length

  const cards = [
    { label: 'Ventas del mes', value: formatCOP(sales), hint: `${monthOrders.length} pedidos sin cancelar` },
    { label: 'Pedidos pendientes', value: String(pending.length), hint: 'Por confirmar por WhatsApp', href: '/admin/pedidos?estado=pendiente' },
    { label: 'Productos activos', value: String(products.filter((p) => p.is_active).length), hint: `de ${products.length} en total`, href: '/admin/productos' },
    { label: 'Tallas en alerta', value: String(alerts.length), hint: `${soldOut} agotadas · umbral ${threshold}`, href: '/admin/inventario?alertas=1', warn: alerts.length > 0 },
  ]

  return (
    <>
      <PageHeader title="Resumen" description={`Hoy, ${now.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' })}`} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => {
          const body = (
            <>
              <p className="flex items-center gap-2 text-sm font-semibold text-smoke">
                {c.warn && <AlertTriangle size={15} className="text-warn" aria-hidden="true" />} {c.label}
              </p>
              <p className="mt-2 text-3xl font-extrabold tracking-tight">{c.value}</p>
              <p className="mt-1 text-sm text-smoke">{c.hint}</p>
            </>
          )
          return c.href ? (
            <Link key={c.label} href={c.href} className="rounded-2xl border border-ink/10 bg-white p-5 transition hover:border-ink/30">{body}</Link>
          ) : (
            <div key={c.label} className="rounded-2xl border border-ink/10 bg-white p-5">{body}</div>
          )
        })}
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <section className="rounded-2xl border border-ink/10 bg-white" aria-labelledby="ultimos">
          <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
            <h2 id="ultimos" className="font-extrabold">Últimos pedidos</h2>
            <Link href="/admin/pedidos" className="-my-3 flex items-center gap-1 py-3 text-sm font-semibold hover:underline">Ver todos <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <ul className="divide-y divide-ink/10">
            {orders.slice(0, 5).map((o) => (
              <li key={o.number}>
                <Link href={`/admin/pedidos/${o.number}`} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-3.5 transition hover:bg-bone/60">
                  <span className="min-w-0">
                    <span className="block font-semibold">{o.customer.firstName} {o.customer.lastName}</span>
                    <span className="block text-sm text-smoke">{o.number} · {formatDate(o.created_at)}</span>
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="font-bold">{formatCOP(o.totals.total)}</span>
                    <StatusBadge status={o.status} label={statusLabel(o.status, o)} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-ink/10 bg-white" aria-labelledby="alertas">
          <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
            <h2 id="alertas" className="font-extrabold">Alertas de stock</h2>
            <Link href="/admin/inventario?alertas=1" className="-my-3 flex items-center gap-1 py-3 text-sm font-semibold hover:underline">Inventario <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          {alerts.length === 0 ? (
            <p className="px-5 py-8 text-center text-smoke">Todo el inventario está por encima del umbral.</p>
          ) : (
            <ul className="divide-y divide-ink/10">
              {alerts.slice(0, 6).map(({ p, v }) => (
                <li key={v.id} className="flex items-center gap-3 px-5 py-3">
                  <ProductThumb product={p} size={40} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{p.name}</span>
                    <span className="block text-sm text-smoke">Talla {v.size}</span>
                  </span>
                  <StockBadge level={stockLevel(v.stock, threshold)}>{v.stock === 0 ? 'Agotado' : `${v.stock} und.`}</StockBadge>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  )
}
