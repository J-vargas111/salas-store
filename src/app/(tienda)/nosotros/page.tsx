import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import Link from 'next/link'
import Benefits from '@/components/Benefits'
import BrandStory from '@/components/BrandStory'
import { store } from '@/data/store'

export const metadata: Metadata = pageMetadata({
  title: 'Nosotros',
  description: `Conoce la historia de ${store.name}. ${store.description}`,
  path: '/nosotros',
})

export default function AboutPage() {
  return (
    <>
      <section className="bg-ink text-bone">
        <div className="mx-auto max-w-[1320px] px-4 pb-16 pt-10 sm:px-6 lg:pb-24 lg:pt-14">
          <nav aria-label="Ruta de navegación" className="mb-6 text-sm text-bone/60">
            <Link href="/" className="transition hover:text-blood">Inicio</Link>
            <span className="mx-2">/</span>
            <span className="font-semibold text-bone">Nosotros</span>
          </nav>
          <h1 className="font-display text-6xl leading-[0.9] sm:text-7xl lg:text-9xl">
            {store.name.toUpperCase()}
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-bone/70">{store.slogan}</p>
        </div>
      </section>
      <BrandStory />
      <Benefits />
      <section className="mx-auto max-w-[1320px] px-4 py-20 text-center sm:px-6">
        <h2 className="font-display text-4xl sm:text-5xl">¿TIENES DUDAS?</h2>
        <p className="mx-auto mt-3 max-w-md text-smoke">Escríbenos y te asesoramos para armar tu outfit.</p>
        <Link href="/contacto" className="mt-8 inline-flex h-14 items-center rounded-full bg-ink px-8 font-bold text-bone transition hover:bg-blood">
          Contáctanos
        </Link>
      </section>
    </>
  )
}
