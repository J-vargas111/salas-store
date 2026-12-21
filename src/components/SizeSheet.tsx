'use client'

import { useState } from 'react'
import BottomSheet from '@/components/BottomSheet'
import { formatCOP } from '@/lib/format'
import type { Product, Variant } from '@/types'

interface Props {
  product: Product
  onClose: () => void
  onAdd: (variant: Variant) => void
}

/** Selector de talla en móvil. Se abre con el botón "+" de la tarjeta cuando el producto tiene tallas. */
export default function SizeSheet({ product, onClose, onAdd }: Props) {
  const [variantId, setVariantId] = useState<string>()
  const variant = product.variants.find((v) => v.id === variantId)

  return (
    <BottomSheet
      className="lg:hidden"
      onClose={onClose}
      title={
        <>
          <p className="text-xs font-semibold text-smoke">{product.brand}</p>
          <h2 className="mt-1 font-bold leading-snug">{product.name}</h2>
          <p className="mt-1 font-extrabold">{formatCOP(product.price)}</p>
        </>
      }
      footer={
        <button
          onClick={() => variant && onAdd(variant)}
          disabled={!variant}
          className="h-14 w-full rounded-full bg-ink font-bold text-bone transition hover:bg-blood disabled:bg-smoke"
        >
          {variant ? 'Agregar al carrito' : 'Selecciona una talla'}
        </button>
      }
    >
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
    </BottomSheet>
  )
}
