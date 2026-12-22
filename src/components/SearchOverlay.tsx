'use client'

import { useRef, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { Search, X } from 'lucide-react'
import { catalogHref } from '@/lib/catalog-params'
import { useModal } from '@/lib/use-modal'
import { useScrollLock } from '@/lib/use-scroll-lock'

/** Buscador que se abre con la lupa del navbar. Lleva a /tienda?q=... */
export default function SearchOverlay({ onClose }: { onClose: () => void }) {
  const router = useRouter()

  const panel = useRef<HTMLDivElement>(null)
  useModal(panel, true, onClose)
  useScrollLock(true)

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const q = String(new FormData(e.currentTarget).get('q') ?? '').trim()
    if (!q) return
    onClose()
    router.push(catalogHref('/tienda', { search: q }))
  }

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-ink/50" onClick={onClose} aria-hidden="true" />
      <div ref={panel} role="dialog" aria-modal="true" aria-label="Buscar productos" className="relative animate-rise bg-bone">
        <form onSubmit={submit} role="search" className="mx-auto flex h-[88px] max-w-[1320px] items-center gap-3 px-4 sm:px-6">
          <Search size={22} className="shrink-0" />
          <label htmlFor="site-q" className="sr-only">Buscar productos</label>
          <input
            id="site-q"
            name="q"
            type="search"
            data-autofocus
            placeholder="¿Qué estás buscando?"
            className="min-w-0 flex-1 bg-transparent font-display text-3xl tracking-wide outline-none placeholder:text-smoke/60 sm:text-4xl"
          />
          <button type="button" onClick={onClose} className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-ink/5" aria-label="Cerrar buscador">
            <X size={22} />
          </button>
        </form>
      </div>
    </div>
  )
}
