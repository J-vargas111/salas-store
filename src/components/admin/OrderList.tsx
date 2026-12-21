'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Search, Store, Truck } from 'lucide-react'
import OrderStatusSelect from '@/components/admin/OrderStatusSelect'
import PageHeader from '@/components/admin/PageHeader'
import { STATUSES, statusLabel, useAdminOrders } from '@/lib/admin/orders'
import { formatDate } from '@/lib/admin/format'
import { useHydrated } from '@/lib/admin/storage'
import type { SeedOrder } from '@/lib/admin/seed'
import { formatCOP } from '@/lib/format'
import { isPickup } from '@/lib/order'
import type { AdminOrder, OrderStatus } from '@/lib/order-inbox'
import { slugify } from '@/lib/slug'

/** /admin/pedidos: lista con filtro por estado, búsqueda y cambio de estado en la misma fila. */
const units = (o: AdminOrder) => o.items.reduce((n, i) => n + i.qty, 0)

export default function OrderList({ seedOrders }: { seedOrders: SeedOrder[] }) {
  const ready = useHydrated()
  const orders = useAdminOrders(seedOrders)
  const initial = useSearchParams().get('estado')
  const [status, setStatus] = useState<OrderStatus | ''>(STATUSES.includes(initial as OrderStatus) ? (initial as OrderStatus) : '')
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')

  const words = slugify(query).split('-').filter(Boolean)
  const filtered = orders.filter((o) => {
    if (status && o.status !== status) return false
    const haystack = slugify([o.number, o.customer.firstName, o.customer.lastName, o.customer.phone, o.customer.city].join(' '))
    return words.every((w) => haystack.includes(w))
  })
  const count = (s: OrderStatus) => orders.filter((o) => o.status === s).length
  const chip = (active: boolean) =>
    `h-10 whitespace-nowrap rounded-full px-4 text-sm font-bold transition ${active ? 'bg-ink text-bone' : 'border-2 border-ink/10 bg-white hover:border-ink/40'}`

  return (
    <>
      <PageHeader title="Pedidos" description={ready ? `${orders.length} pedidos · los nuevos llegan desde el checkout de la tienda` : undefined} />

      <div className="no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filtrar por estado">
        <button type="button" aria-pressed={status === ''} onClick={() => setStatus('')} className={chip(status === '')}>
          Todos {ready && <span className="opacity-60">{orders.length}</span>}
        </button>
        {STATUSES.map((s) => (
          <button key={s} type="button" aria-pressed={status === s} onClick={() => setStatus(s)} className={chip(status === s)}>
            {statusLabel(s)} {ready && <span className="opacity-60">{count(s)}</span>}
          </button>
        ))}
      </div>

      <label className="relative mb-5 block">
        <span className="sr-only">Buscar pedidos</span>
        <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-smoke" aria-hidden="true" />
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar por número, cliente, celular o ciudad" className="h-11 w-full rounded-xl border-2 border-ink/10 bg-white pl-11 pr-4 text-base outline-none focus:border-ink" />
      </label>

      {error && <p role="alert" className="mb-4 rounded-xl bg-blood/10 px-4 py-3 text-sm font-semibold text-blood">{error}</p>}

      {!ready ? (
        <p className="py-24 text-center text-smoke" role="status">Cargando…</p>
      ) : filtered.length === 0 ? (
        <p className="rounded-2xl border border-ink/10 bg-white px-5 py-16 text-center text-smoke" role="status">No hay pedidos con esos filtros.</p>
      ) : (
        <>
          <p className="sr-only" role="status">{filtered.length} pedidos</p>
          <div className="hidden overflow-hidden rounded-2xl border border-ink/10 bg-white md:block">
            <table className="w-full text-left text-[15px]">
              <thead className="border-b border-ink/10 text-sm text-smoke">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">Pedido</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Cliente</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Entrega</th>
                  <th scope="col" className="px-3 py-3 text-right font-semibold">Total</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {filtered.map((o) => (
                  <tr key={o.number} className="transition hover:bg-bone/50">
                    <td className="px-5 py-3">
                      <Link href={`/admin/pedidos/${o.number}`} className="font-semibold hover:underline">{o.number}</Link>
                      <span className="block text-sm text-smoke">{formatDate(o.created_at)}</span>
                    </td>
                    <td className="px-3 py-3">
                      {o.customer.firstName} {o.customer.lastName}
                      <span className="block text-sm text-smoke">{units(o)} {units(o) === 1 ? 'producto' : 'productos'}</span>
                    </td>
                    <td className="px-3 py-3">
                      <span className="flex items-center gap-2 text-sm">
                        {isPickup(o.totals) ? <><Store size={16} aria-hidden="true" /> Recoger en tienda</> : <><Truck size={16} aria-hidden="true" /> {o.customer.city}</>}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-right font-bold">{formatCOP(o.totals.total)}</td>
                    <td className="px-5 py-3"><OrderStatusSelect order={o} onError={setError} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="space-y-3 md:hidden">
            {filtered.map((o) => (
              <li key={o.number} className="rounded-2xl border border-ink/10 bg-white p-4">
                <div className="flex items-start justify-between gap-3">
                  <Link href={`/admin/pedidos/${o.number}`} className="min-w-0">
                    <span className="block font-semibold underline-offset-2 hover:underline">{o.customer.firstName} {o.customer.lastName}</span>
                    <span className="block text-sm text-smoke">{o.number} · {formatDate(o.created_at)}</span>
                  </Link>
                  <span className="shrink-0 font-bold">{formatCOP(o.totals.total)}</span>
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <span className="flex items-center gap-1.5 text-sm text-smoke">
                    {isPickup(o.totals) ? <><Store size={15} aria-hidden="true" /> Recoger</> : <><Truck size={15} aria-hidden="true" /> {o.customer.city}</>}
                  </span>
                  <OrderStatusSelect order={o} onError={setError} />
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  )
}
