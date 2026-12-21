import { formatCOP } from '../lib/format'
import { announcements, store } from '../data/store'

const messages = announcements.map((m) => m.replace('{freeShipping}', formatCOP(store.freeShippingFrom)))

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
