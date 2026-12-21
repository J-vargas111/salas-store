'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Minus, Plus, Trash2 } from 'lucide-react'
import ProductArt from '@/components/ProductArt'
import { useCart } from '@/context/CartContext'
import { formatCOP } from '@/lib/format'
import type { CartItem } from '@/types'

interface Props {
  item: CartItem
  /** Se llama al tocar el nombre o la imagen (ej. para cerrar el panel lateral). */
  onNavigate?: () => void
  /** Solo lectura: sin botones de cantidad ni eliminar (resumen del checkout). */
  readOnly?: boolean
}

/** Línea de producto del carrito. La usan el panel lateral, /carrito y el resumen del pedido. */
export default function CartLine({ item, onNavigate, readOnly }: Props) {
  const { setQty, remove } = useCart()
  const { variant_id, slug, name, price, art, image, qty, size, stock } = item
  const href = `/producto/${slug}`

  return (
    <li className="flex gap-4 py-5">
      <Link
        href={href}
        onClick={onNavigate}
        tabIndex={-1}
        aria-hidden="true"
        className="relative grid h-24 w-20 shrink-0 place-items-center overflow-hidden rounded-xl"
        style={{ backgroundColor: art.bg }}
      >
        {image ? (
          <Image src={image} alt="" fill sizes="80px" className="object-cover" />
        ) : (
          <ProductArt kind={art.kind} color={art.color} className="w-[85%]" />
        )}
        {readOnly && (
          <span className="absolute right-1 top-1 grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[11px] font-bold text-bone">{qty}</span>
        )}
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex justify-between gap-2">
          <div className="min-w-0">
            <Link href={href} onClick={onNavigate} className="-my-3.5 block py-3.5 text-sm font-bold leading-snug transition hover:text-blood">
              {name}
            </Link>
            {size !== 'Única' && <p className="text-xs text-smoke">Talla {size}</p>}
          </div>
          {!readOnly && (
            <button
              type="button"
              onClick={() => remove(variant_id)}
              className="-mr-2 -mt-2 grid h-11 w-11 shrink-0 place-items-center text-smoke hover:text-blood"
              aria-label={`Eliminar ${name}`}
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
        <div className="mt-auto flex items-center justify-between gap-2">
          {readOnly ? (
            <span className="text-xs text-smoke">{formatCOP(price)} c/u</span>
          ) : (
            <div className="flex items-center rounded-full border border-ink/15">
              <button type="button" onClick={() => setQty(variant_id, qty - 1)} className="grid h-11 w-11 place-items-center" aria-label={`Quitar una unidad de ${name}`}>
                <Minus size={14} />
              </button>
              <span className="w-6 text-center text-sm font-bold" aria-live="polite">{qty}</span>
              <button
                type="button"
                onClick={() => setQty(variant_id, qty + 1)}
                disabled={qty >= stock}
                className="grid h-11 w-11 place-items-center disabled:cursor-not-allowed disabled:opacity-30"
                aria-label={qty >= stock ? `No hay más unidades de ${name}` : `Agregar una unidad de ${name}`}
              >
                <Plus size={14} />
              </button>
            </div>
          )}
          <p className="font-extrabold">{formatCOP(price * qty)}</p>
        </div>
      </div>
    </li>
  )
}
