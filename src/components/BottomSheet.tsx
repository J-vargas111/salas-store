'use client'

import { useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useModal } from '@/lib/use-modal'
import { useScrollLock } from '@/lib/use-scroll-lock'

interface Props {
  /** Título visible del panel (también es su nombre accesible). */
  title: ReactNode
  onClose: () => void
  children: ReactNode
  /** Zona fija abajo (botón principal). */
  footer?: ReactNode
  /** Clases extra para el contenedor (ej. `lg:hidden` si solo se usa en móvil). */
  className?: string
}

/**
 * Panel que sube desde abajo, pensado para móvil. Se usa en el selector de talla
 * de la tarjeta, en los filtros del catálogo y en la guía de tallas. En escritorio se ve centrado y más angosto. Se monta solo mientras está abierto:
 * cierra con Escape o tocando el fondo, y bloquea el scroll de la página.
 */
export default function BottomSheet({ title, onClose, children, footer, className = '' }: Props) {
  const panel = useRef<HTMLDivElement>(null)
  const titleId = useId()
  useModal(panel, true, onClose)
  useScrollLock(true)

  return createPortal(
    <div className={`fixed inset-0 z-50 ${className}`}>
      <div className="absolute inset-0 bg-ink/50" onClick={onClose} aria-hidden="true" />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="absolute inset-x-0 bottom-0 flex max-h-[88vh] animate-rise flex-col rounded-t-3xl bg-bone lg:inset-x-auto lg:bottom-auto lg:left-1/2 lg:top-1/2 lg:max-h-[85vh] lg:w-[calc(100%-3rem)] lg:max-w-2xl lg:-translate-x-1/2 lg:-translate-y-1/2 lg:rounded-3xl"
      >
        <div className="flex shrink-0 items-start justify-between gap-4 px-5 pb-3 pt-5">
          <div id={titleId} className="min-w-0 flex-1">{title}</div>
          <button onClick={onClose} className="-mr-2 -mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full transition hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blood" aria-label="Cerrar">
            <X size={22} />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-5">{children}</div>
        {footer && <div className="shrink-0 border-t border-ink/10 px-5 pb-8 pt-4 lg:pb-5">{footer}</div>}
      </div>
    </div>,
    document.body,
  )
}
