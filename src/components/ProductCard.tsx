import { useState } from 'react'
import { Heart, Plus } from 'lucide-react'
import ProductArt from './ProductArt'
import { discount, formatCOP } from '../lib/format'
import { useCart } from '../context/CartContext'
import type { Product } from '../types'

const badgeStyle: Record<NonNullable<Product['badge']>, string> = {
  Nuevo: 'bg-ink text-bone',
  Top: 'bg-bone text-ink',
  Oferta: 'bg-blood text-white',
}

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart()
  const [liked, setLiked] = useState(false)
  const [size, setSize] = useState(product.sizes?.[1] ?? product.sizes?.[0])
  const off = discount(product.price, product.oldPrice)

  return (
    <article className="group">
      <div
        className="relative aspect-[4/5] overflow-hidden rounded-3xl"
        style={{ backgroundColor: product.bg }}
      >
        {product.image ? (
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <ProductArt
            kind={product.art}
            color={product.color}
            className="absolute inset-[10%] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
          />
        )}

        <div className="absolute left-3 top-3 flex gap-1.5">
          {product.badge && (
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

        {/* Panel de compra rápida */}
        <button
          onClick={() => add(product, size)}
          className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-ink text-bone shadow-lg lg:hidden"
          aria-label={`Agregar ${product.name} al carrito`}
        >
          <Plus size={18} />
        </button>
        <div className="absolute inset-x-3 bottom-3 hidden translate-y-0 rounded-2xl lg:block bg-white/95 p-2 backdrop-blur transition duration-300 lg:translate-y-[120%] lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100">
          {product.sizes && (
            <div className="no-scrollbar mb-2 flex gap-1 overflow-x-auto">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`h-8 min-w-9 shrink-0 rounded-lg px-2 text-xs font-bold transition ${
                    s === size ? 'bg-ink text-bone' : 'bg-ink/5 hover:bg-ink/10'
                  }`}
                  aria-pressed={s === size}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
          <button
            onClick={() => add(product, size)}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-ink text-sm font-bold text-bone transition hover:bg-blood"
          >
            <Plus size={16} /> Agregar al carrito
          </button>
        </div>
      </div>

      <div className="mt-4 px-1">
        <p className="text-xs font-semibold text-smoke">{product.brand}</p>
        <h3 className="mt-1 text-[15px] font-bold leading-snug">{product.name}</h3>
        <p className="mt-1.5 flex items-baseline gap-2">
          <span className="text-[17px] font-extrabold">{formatCOP(product.price)}</span>
          {product.oldPrice && <span className="text-sm text-smoke line-through">{formatCOP(product.oldPrice)}</span>}
        </p>
      </div>
    </article>
  )
}
