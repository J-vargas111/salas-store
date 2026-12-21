import type { Metadata } from 'next'
import Link from 'next/link'
import { Search } from 'lucide-react'
import StoreShell from '@/components/StoreShell'
import { getCategories } from '@/lib/catalog'

export const metadata: Metadata = {
  title: 'Página no encontrada',
}

export default async function NotFound() {
  const categories = await getCategories()
  return (
    // La 404 de la raíz no recibe el layout de (tienda): pone el marco de la tienda a mano.
    <StoreShell>
      <section className="mx-auto max-w-2xl px-4 pb-24 pt-16 text-center sm:px-6 lg:pt-24">
        <p className="font-display text-[9rem] leading-none text-blood sm:text-[12rem]">404</p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl">NO ENCONTRAMOS ESTA PÁGINA</h1>
        <p className="mx-auto mt-4 max-w-md text-smoke">Puede que el enlace esté mal escrito o que el producto ya no esté disponible. Busca lo que necesitas:</p>

        {/* Formulario GET: funciona sin JavaScript y lleva a /tienda?q=… */}
        <form action="/tienda" role="search" className="mx-auto mt-8 flex max-w-md gap-2">
          <label htmlFor="buscar-404" className="sr-only">Buscar productos</label>
          <input
            id="buscar-404"
            name="q"
            type="search"
            placeholder="Ej. reloj negro"
            className="h-12 min-w-0 flex-1 rounded-full border-2 border-ink/15 bg-white px-5 text-base outline-none transition focus:border-ink"
          />
          <button type="submit" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-bone transition hover:bg-blood" aria-label="Buscar">
            <Search size={19} />
          </button>
        </form>

        <ul className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <li key={c.id}>
              <Link href={`/categoria/${c.slug}`} className="inline-flex h-11 items-center rounded-full border-2 border-ink/15 px-5 font-semibold transition hover:border-ink">
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/" className="mt-10 inline-flex h-14 items-center rounded-full bg-ink px-8 font-bold text-bone transition hover:bg-blood">
          Volver al inicio
        </Link>
      </section>
    </StoreShell>
  )
}
