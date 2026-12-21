import { store } from '@/data/store'
import { formatCOP } from '@/lib/format'
import { isPickup, shippingLabel, type OrderTotals as Totals } from '@/lib/order'

/** Subtotal, envío y total. Avisa cuánto falta para el envío gratis. */
export default function OrderTotals({ totals }: { totals: Totals }) {
  const pickup = isPickup(totals)
  // Recogiendo en tienda no aplica el aviso de envío gratis.
  const missing = pickup ? 0 : store.freeShippingFrom - totals.subtotal
  return (
    <div className="space-y-2 text-[15px]">
      <dl className="space-y-2">
        <div className="flex justify-between">
          <dt className="text-smoke">Subtotal</dt>
          <dd className="font-bold">{formatCOP(totals.subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-smoke">{pickup ? 'Entrega' : 'Envío'}</dt>
          <dd className={`text-right font-bold ${totals.shipping === 0 ? 'text-blood' : ''}`}>{shippingLabel(totals)}</dd>
        </div>
      </dl>
      {missing > 0 && (
        <p className="text-xs text-smoke">Te faltan {formatCOP(missing)} para el envío gratis.</p>
      )}
      <dl>
        <div className="flex items-baseline justify-between border-t border-ink/10 pt-3">
          <dt className="font-bold">Total</dt>
          <dd className="font-display text-3xl">{formatCOP(totals.total)}</dd>
        </div>
      </dl>
    </div>
  )
}
