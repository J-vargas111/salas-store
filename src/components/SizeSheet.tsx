'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { formatCOP } from '@/lib/format'
import type { Product, Variant } from '@/types'

interface Props {
  product: Product
  onClose: () => void
  onAdd: (variant: Variant) => void
}

/**
 * Selector de talla en móvil (bottom sheet). Se abre con el botón "+" de la tarjeta
 * cuando el producto tiene tallas. Se monta solo mientras está abierto.
 */
export default function SizeSheet({ product, onClose, onAdd }: Props) {
  const [variantId, setVariantId] = useState<string>()
  const variant = product.variants.find((v) => v.id === variantId)
  const titleId = `talla-${product.id}`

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
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="absolute inset-0 bg-ink/50" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="absolute inset-x-0 bottom-0 animate-rise rounded-t-3xl bg-bone px-5 pb-8 pt-5"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-smoke">{product.brand}</p>
            <h2 id={titleId} className="mt-1 font-bold leading-snug">{product.name}</h2>
            <p className="mt-1 font-extrabold">{formatCOP(product.price)}</p>
          </div>
          <button onClick={onClose} className="-mr-2 -mt-1 grid h-11 w-11 shrink-0 place-items-center" aria-label="Cerrar">
            <X size={22} />
          </button>
        </div>

        <p className="mb-3 mt-6 text-sm font-bold">Elige tu talla</p>
        <div className="grid grid-cols-4 gap-2">
          {product.variants.map((v) => (
            <button
              key={v.id}
              onClick={() => setVariantId(v.id)}
              disabled={v.stock === 0}
              aria-pressed={v.id === variantId}
              aria-label={v.stock === 0 ? `Talla ${v.size}, agotada` : `Talla ${v.size}`}
              className={`h-12 rounded-xl text-sm font-bold transition disabled:cursor-not-allowed disabled:text-smoke/50 disabled:line-through ${
                v.id === variantId ? 'bg-ink text-bone' : 'bg-ink/5'
              }`}
            >
              {v.size}
            </button>
          ))}
        </div>

        <button
          onClick={() => variant && onAdd(variant)}
          disabled={!variant}
          className="mt-6 h-14 w-full rounded-full bg-ink font-bold text-bone transition hover:bg-blood disabled:bg-smoke"
        >
          {variant ? 'Agregar al carrito' : 'Selecciona una talla'}
        </button>
      </div>
    </div>,
    document.body,
  )
}
