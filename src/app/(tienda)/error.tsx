'use client'

import Link from 'next/link'
import { useEffect } from 'react'

/** Página de error inesperado. Permite reintentar sin recargar todo el sitio. */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <section className="mx-auto max-w-2xl px-4 pb-24 pt-16 text-center sm:px-6 lg:pt-24">
      <p className="font-display text-7xl leading-none text-blood sm:text-8xl">UPS</p>
      <h1 className="mt-4 font-display text-4xl sm:text-5xl">ALGO SALIÓ MAL</h1>
      <p className="mx-auto mt-4 max-w-md text-smoke">Tuvimos un problema al cargar esta página. Intenta de nuevo; si sigue pasando, escríbenos por WhatsApp.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className="inline-flex h-14 items-center rounded-full bg-ink px-8 font-bold text-bone transition hover:bg-blood">
          Intentar de nuevo
        </button>
        <Link href="/tienda" className="inline-flex h-14 items-center rounded-full border-2 border-ink px-8 font-bold transition hover:bg-ink hover:text-bone">
          Ir a la tienda
        </Link>
      </div>
    </section>
  )
}
