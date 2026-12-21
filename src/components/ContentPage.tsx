import type { ReactNode } from 'react'
import Link from 'next/link'
import { Info } from 'lucide-react'
import type { ContentPageData } from '@/data/content'
import { fillStoreText } from '@/lib/store-text'

interface Props {
  page: ContentPageData
  /** Contenido extra después de las secciones (ej. formulario, tablas). */
  children?: ReactNode
}

/** Plantilla de las páginas de ayuda y legales. */
export default function ContentPage({ page, children }: Props) {
  return (
    <section className="mx-auto max-w-3xl px-4 pb-20 pt-10 sm:px-6 lg:pb-28 lg:pt-14">
      <nav aria-label="Ruta de navegación" className="mb-6 text-sm text-smoke">
        <Link href="/" className="transition hover:text-blood">Inicio</Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-ink">{page.title}</span>
      </nav>
      <p className="mb-3 text-sm font-bold text-blood">{page.kicker}</p>
      <h1 className="font-display text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">{page.title.toUpperCase()}</h1>

      {page.legal && (
        <p className="mt-8 flex items-start gap-3 rounded-2xl bg-ink px-5 py-4 text-sm text-bone">
          <Info size={18} className="mt-0.5 shrink-0 text-blood" />
          <span>
            <b>Plantilla de ejemplo:</b> este texto no está vigente. Debe revisarlo un abogado y completarlo con los datos reales de la tienda antes de publicar.
          </span>
        </p>
      )}

      {page.sample && (
        <p className="mt-8 flex items-start gap-3 rounded-2xl bg-sand px-5 py-4 text-sm">
          <Info size={18} className="mt-0.5 shrink-0 text-blood" />
          <span>
            <b>Condiciones de ejemplo:</b> plazos y costos pendientes de confirmar por la tienda.
          </span>
        </p>
      )}

      <div className="mt-10 space-y-10">
        {page.sections.map((s) => (
          <div key={s.heading}>
            <h2 className="mb-3 text-xl font-extrabold">{s.heading}</h2>
            {s.paragraphs?.map((p) => (
              <p key={p} className="mb-3 text-[16px] leading-relaxed text-smoke">{fillStoreText(p)}</p>
            ))}
            {s.list && (
              <ul className="list-disc space-y-2 pl-5 text-[16px] leading-relaxed text-smoke marker:text-blood">
                {s.list.map((item) => <li key={item}>{fillStoreText(item)}</li>)}
              </ul>
            )}
          </div>
        ))}
      </div>

      {children}
    </section>
  )
}
