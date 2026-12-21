import type { StockLevel } from '@/lib/admin/inventory'
import type { OrderStatus } from '@/lib/order-inbox'

const pill = 'inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold'

export function StockBadge({ level, children }: { level: StockLevel; children: React.ReactNode }) {
  const tone = { agotado: 'bg-blood/10 text-blood', poco: 'bg-warn/12 text-warn', ok: 'bg-ink/5 text-ink' }[level]
  return <span className={`${pill} ${tone}`}>{children}</span>
}

export function ActiveBadge({ active }: { active: boolean }) {
  return <span className={`${pill} ${active ? 'bg-success/12 text-success' : 'bg-ink/5 text-smoke'}`}>{active ? 'Activo' : 'Inactivo'}</span>
}

export const statusTone: Record<OrderStatus, string> = {
  pendiente: 'bg-warn/12 text-warn',
  pagado: 'bg-ink/10 text-ink',
  enviado: 'bg-ink text-bone',
  entregado: 'bg-success/12 text-success',
  cancelado: 'bg-ink/5 text-smoke line-through',
}

export function StatusBadge({ status, label }: { status: OrderStatus; label: string }) {
  return <span className={`${pill} ${statusTone[status]}`}>{label}</span>
}
