'use client'

import { useEffect } from 'react'

export default function AdminError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])
  return (
    <div className="rounded-2xl border border-ink/10 bg-white px-5 py-16 text-center">
      <h1 className="font-display text-4xl">ALGO SALIÓ MAL</h1>
      <p className="mt-2 text-smoke">No se pudo cargar esta sección del panel.</p>
      <button type="button" onClick={reset} className="mt-6 inline-flex h-11 items-center rounded-full bg-ink px-5 font-bold text-bone">Intentar de nuevo</button>
    </div>
  )
}
