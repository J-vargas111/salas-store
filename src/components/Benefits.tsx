import { CreditCard, RefreshCw, ShieldCheck, Truck, type LucideIcon } from 'lucide-react'
import { benefits, type BenefitIcon } from '../data/store'

// TODO: confirmar condiciones reales con el cliente (textos en data/store.ts).
const icons: Record<BenefitIcon, LucideIcon> = {
  truck: Truck,
  card: CreditCard,
  refresh: RefreshCw,
  shield: ShieldCheck,
}

const items = benefits.map((b) => ({ ...b, icon: icons[b.icon] }))

export default function Benefits() {
  return (
    <section className="border-b border-ink/10 bg-bone">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-start gap-4 bg-bone px-6 py-8">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-bone">
              <Icon size={20} />
            </span>
            <div>
              <h3 className="font-bold">{title}</h3>
              <p className="mt-1 text-sm text-smoke">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
