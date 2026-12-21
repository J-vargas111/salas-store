import Link from 'next/link'
import { AtSign, MapPin, MessageCircle } from 'lucide-react'
import Logo from '@/components/Logo'
import { footerColumns, store } from '@/data/store'
import type { Category } from '@/types'

// Año calculado al generar la página (el sitio es estático).
const year = new Date().getFullYear()

export default function Footer({ categories }: { categories: Category[] }) {
  // La columna "Tienda" sale del catálogo; las demás, de data/store.ts.
  const columns = [
    { title: 'Tienda', links: categories.map((c) => ({ label: c.name, href: `/categoria/${c.slug}` })) },
    ...footerColumns,
  ]

  return (
    <footer className="bg-ink text-bone">
      <div className="mx-auto max-w-[1320px] px-4 pt-16 sm:px-6">
        <div className="grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-sm text-bone/60">
              {store.slogan}
            </p>
            <ul className="mt-6 space-y-3 text-sm text-bone/80">
              <li className="flex items-center gap-3"><MessageCircle size={16} /> {store.whatsappLabel}</li>
              <li className="flex items-center gap-3"><AtSign size={16} /> {store.instagram}</li>
              <li className="flex items-center gap-3"><MapPin size={16} /> {store.city}</li>
            </ul>
          </div>
          {columns.map((c) => (
            <div key={c.title}>
              <h3 className="mb-4 text-sm font-bold text-bone/50">{c.title}</h3>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-[15px] transition hover:text-blood">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="select-none overflow-hidden text-center font-display text-[22vw] leading-[0.78] text-bone/[0.07] lg:text-[260px]">
          SALAS
        </p>
        <div className="flex flex-col gap-2 border-t border-bone/10 py-6 text-xs text-bone/50 sm:flex-row sm:justify-between">
          <p>© {year} Salas Store. Todos los derechos reservados.</p>
          <p>Demo de diseño · contenido de muestra</p>
        </div>
      </div>
    </footer>
  )
}
