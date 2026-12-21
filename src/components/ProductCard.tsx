'use client'

import { useCallback, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, Plus } from 'lucide-react'
import ProductArt from '@/components/ProductArt'
import SizeSheet from '@/components/SizeSheet'
import { discount, formatCOP } from '@/lib/format'
import { useCart } from '@/context/CartContext'
import type { Product } from '@/types'

const badgeStyle: Record<NonNullable<Product['badge']>, string> = {
  Nuevo: 'bg-ink text-bone',
  Top: 'bg-bone text-ink',
  Oferta: 'bg-blood text-white',
}

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart()
  const [liked, setLiked] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)
  const closeSheet = useCallback(() => setSheetOpen(false), [])
  // Talla por defecto: la segunda disponible (suele ser M o 40), o la primera con stock.
  const available = product.variants.filter((v) => v.stock > 0)
  const [variantId, setVariantId] = useState(available[1]?.id ?? available[0]?.id)
  const variant = product.variants.find((v) => v.id === variantId)
  const hasSizes = product.variants.length > 1 || product.variants[0]?.size !== 'Única'
  const off = discount(product.price, product.compare_at_price)
  const image = product.images[0]
  const addToCart = () => variant && add(product, variant)
  const soldOut = available.length === 0
  const href = `/producto/${product.slug}`

  return (
    <article className="group">
      <div
        className="relative aspect-[4/5] overflow-hidden rounded-3xl"
        style={{ backgroundColor: product.art.bg }}
      >
        {/* Link de la imagen: fuera de él quedan el corazón, el "+" y el panel de tallas */}
        <Link href={href} tabIndex={-1} aria-hidden="true" className="absolute inset-0 block">
          {image ? (
            <Image
              src={image.url}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="object-cover"
            />
          ) : (
            <ProductArt
              kind={product.art.kind}
              color={product.art.color}
              className="absolute inset-[10%] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
            />
          )}
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex gap-1.5">
          {soldOut && <span className="rounded-full bg-smoke px-3 py-1 text-xs font-bold text-white">Agotado</span>}
          {product.badge && !soldOut && (
            <span className={`rounded-full px-3 py-1 text-xs font-bold ${badgeStyle[product.badge]}`}>{product.badge}</span>
          )}
          {off > 0 && <span className="hidden rounded-full bg-white sm:inline px-2.5 py-1 text-xs font-bold text-blood">-{off}%</span>}
        </div>

        <button
          onClick={() => setLiked((v) => !v)}
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-ink backdrop-blur transition hover:scale-110"
          aria-label={liked ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          aria-pressed={liked}
        >
          <Heart size={17} className={liked ? 'fill-blood text-blood' : ''} />
        </button>

        {/* Compra rápida en móvil: con tallas abre el selector; talla única agrega directo */}
        <button
          onClick={hasSizes ? () => setSheetOpen(true) : addToCart}
          disabled={!variant}
          className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-ink text-bone shadow-lg disabled:cursor-not-allowed disabled:bg-smoke/70 lg:hidden"
          aria-label={soldOut ? `${product.name}, agotado` : `Agregar ${product.name} al carrito`}
        >
          <Plus size={18} />
        </button>
        <div className="absolute inset-x-3 bottom-3 hidden translate-y-0 rounded-2xl lg:block bg-white/95 p-2 backdrop-blur transition duration-300 lg:translate-y-[120%] lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100">
          {hasSizes && (
            <div className="no-scrollbar mb-2 flex gap-1 overflow-x-auto">
              {product.variants.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setVariantId(v.id)}
                  disabled={v.stock === 0}
                  className={`h-8 min-w-9 shrink-0 rounded-lg px-2 text-xs font-bold transition disabled:cursor-not-allowed disabled:text-smoke/50 disabled:line-through ${
                    v.id === variantId ? 'bg-ink text-bone' : 'bg-ink/5 hover:bg-ink/10'
                  }`}
                  aria-pressed={v.id === variantId}
                  aria-label={v.stock === 0 ? `Talla ${v.size}, agotada` : `Talla ${v.size}`}
                >
                  {v.size}
                </button>
              ))}
            </div>
          )}
          <button
            onClick={addToCart}
            disabled={!variant}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-ink text-sm font-bold text-bone transition hover:bg-blood disabled:bg-smoke"
          >
            {variant && <Plus size={16} />} {variant ? 'Agregar al carrito' : 'Agotado'}
          </button>
        </div>
      </div>

      <div className="mt-4 px-1">
        <p className="text-xs font-semibold text-smoke">{product.brand}</p>
        <h3 className="mt-1 text-[15px] font-bold leading-snug">
          <Link href={href} className="transition hover:text-blood">{product.name}</Link>
        </h3>
        <p className="mt-1.5 flex items-baseline gap-2">
          <span className="text-[17px] font-extrabold">{formatCOP(product.price)}</span>
          {product.compare_at_price && (
            <span className="text-sm text-smoke line-through">{formatCOP(product.compare_at_price)}</span>
          )}
        </p>
      </div>
      {sheetOpen && (
        <SizeSheet
          product={product}
          onClose={closeSheet}
          onAdd={(v) => {
            setSheetOpen(false)
            add(product, v)
          }}
        />
      )}
    </article>
  )
}
