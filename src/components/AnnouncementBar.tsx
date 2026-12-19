import { formatCOP } from '../lib/format'
import { store } from '../data/store'

const messages = [
  `Envío gratis en compras desde ${formatCOP(store.freeShippingFrom)}`,
  'Pago contra entrega en las principales ciudades',
  'Cambios fáciles · Compra 100% segura',
]

export default function AnnouncementBar() {
  return (
    <div className="bg-ink text-bone text-xs sm:text-[13px]">
      <div className="mx-auto flex max-w-[1320px] items-center justify-center gap-8 px-4 py-2.5">
        {messages.map((m, i) => (
          <p key={m} className={i === 0 ? 'font-semibold' : 'hidden md:block text-bone/70'}>
            {m}
          </p>
        ))}
      </div>
    </div>
  )
}
