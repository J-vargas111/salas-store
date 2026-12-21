'use client'

import { useEffect, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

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
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
    }
  }, [onClose])

  return createPortal(
    <div className={`fixed inset-0 z-50 ${className}`}>
      <div className="absolute inset-0 bg-ink/50" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="bottom-sheet-title"
        className="absolute inset-x-0 bottom-0 flex max-h-[88vh] animate-rise flex-col rounded-t-3xl bg-bone lg:left-1/2 lg:right-auto lg:w-full lg:max-w-2xl lg:-translate-x-1/2"
      >
        <div className="flex items-start justify-between gap-4 px-5 pt-5">
          <div id="bottom-sheet-title" className="min-w-0 flex-1">{title}</div>
          <button onClick={onClose} className="-mr-2 -mt-1 grid h-11 w-11 shrink-0 place-items-center" aria-label="Cerrar">
            <X size={22} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 pb-5">{children}</div>
        {footer && <div className="border-t border-ink/10 px-5 pb-8 pt-4">{footer}</div>}
      </div>
    </div>,
    document.body,
  )
}
