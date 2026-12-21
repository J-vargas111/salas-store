'use client'

import Link from 'next/link'
import { Heart } from 'lucide-react'
import ProductCard from '@/components/ProductCard'
import { useFavorites } from '@/lib/favorites'
import type { Product } from '@/types'

interface Props {
  /** Catálogo desde el servidor; se filtra por los ids guardados en el navegador. */
  products: Product[]
}

/** Página /favoritos. En la fase 7 se consultarán solo los productos guardados. */
export default function FavoritesView({ products }: Props) {
  const { ids, ready } = useFavorites()
  // Se respeta el orden en que se guardaron (el más reciente primero) y se ignoran ids que ya no existen.
  const favorites = [...ids].reverse().flatMap((id) => products.find((p) => p.id === id) ?? [])

  return (
    <section className="mx-auto max-w-[1320px] px-4 pb-20 pt-10 sm:px-6 lg:pb-28 lg:pt-14">
      <nav aria-label="Ruta de navegación" className="mb-6 text-sm text-smoke">
        <Link href="/" className="transition hover:text-blood">Inicio</Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-ink">Favoritos</span>
      </nav>
      <h1 className="font-display text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">FAVORITOS</h1>

      {!ready ? (
        <p className="py-24 text-center text-smoke" role="status">Cargando…</p>
      ) : favorites.length === 0 ? (
        <div className="mx-auto max-w-md py-20 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-sand">
            <Heart size={26} />
          </span>
          <h2 className="mt-6 text-2xl font-extrabold">Aún no tienes favoritos</h2>
          <p className="mt-2 text-smoke">Toca el corazón de un producto para guardarlo aquí.</p>
          <Link href="/tienda" className="mt-8 inline-flex h-12 items-center rounded-full bg-ink px-6 font-bold text-bone transition hover:bg-blood">
            Ir a la tienda
          </Link>
        </div>
      ) : (
        <>
          <p className="mt-3 text-smoke" role="status">
            {favorites.length} {favorites.length === 1 ? 'producto guardado' : 'productos guardados'} en este navegador.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
            {favorites.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </>
      )}
    </section>
  )
}
