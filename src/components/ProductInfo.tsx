'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronDown, Heart, Plus, Ruler } from 'lucide-react'
import BottomSheet from '@/components/BottomSheet'
import { useCart } from '@/context/CartContext'
import { productInfo, store, whatsappLink } from '@/data/store'
import { sizeGuideFor } from '@/data/size-guides'
import { discount, formatCOP } from '@/lib/format'
import type { Product } from '@/types'

const NO_SIZE = 'Única'

const badgeStyle: Record<NonNullable<Product['badge']>, string> = {
  Nuevo: 'bg-ink text-bone',
  Top: 'bg-sand text-ink',
  Oferta: 'bg-blood text-white',
}

/** Columna de información de la página de producto: precio, tallas, botones y detalles. */
export default function ProductInfo({ product }: { product: Product }) {
  const { add } = useCart()
  const hasSizes = product.variants.length > 1 || product.variants[0]?.size !== NO_SIZE
  const soldOut = product.variants.every((v) => v.stock === 0)
  const [variantId, setVariantId] = useState<string | undefined>(hasSizes ? undefined : product.variants[0]?.id)
  const variant = product.variants.find((v) => v.id === variantId && v.stock > 0)
  const [liked, setLiked] = useState(false)
  const [guideOpen, setGuideOpen] = useState(false)
  const [highlight, setHighlight] = useState(false)
  const sizesRef = useRef<HTMLDivElement>(null)
  const highlightTimer = useRef<number | undefined>(undefined)
  const closeGuide = useCallback(() => setGuideOpen(false), [])
  const guide = sizeGuideFor(product.variants.map((v) => v.size))
  const off = discount(product.price, product.compare_at_price)

  // En móvil la barra fija inferior taparía el final de la página (incluido el footer):
  // se reserva su espacio con padding en <body> mientras esta página está abierta.
  useEffect(() => {
    const classes = ['pb-[76px]', 'lg:pb-0']
    document.body.classList.add(...classes)
    return () => {
      document.body.classList.remove(...classes)
      window.clearTimeout(highlightTimer.current)
    }
  }, [])

  /** Agrega al carrito; si falta la talla, baja al selector y lo resalta. */
  const addToCart = () => {
    if (variant) return add(product, variant)
    sizesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    setHighlight(true)
    window.clearTimeout(highlightTimer.current)
    highlightTimer.current = window.setTimeout(() => setHighlight(false), 1600)
  }

  const url = `${store.siteUrl}/producto/${product.slug}`
  const sizeText = !hasSizes ? '' : ` · Talla ${variant?.size ?? 'por confirmar'}`
  const whatsappText = soldOut
    ? `Hola ${store.name}, me avisan cuando llegue: ${product.name}${sizeText} · ${url}`
    : `Hola ${store.name}, quiero pedir: ${product.name}${sizeText} · ${formatCOP(product.price)} · ${url}`

  const addLabel = soldOut ? 'Agotado' : variant ? 'Agregar al carrito' : 'Selecciona una talla'
  const fill = (text: string) =>
    text
      .replace('{freeShipping}', formatCOP(store.freeShippingFrom))
      .replace('{paymentMethods}', store.paymentMethods.map((m) => m.label).join(', ').replace(/, ([^,]*)$/, ' o $1').toLowerCase())

  return (
    <div className="lg:sticky lg:top-28">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="mb-3 flex flex-wrap gap-1.5">
            {soldOut && <span className="rounded-full bg-smoke px-3 py-1 text-xs font-bold text-white">Agotado</span>}
            {product.badge && !soldOut && (
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${badgeStyle[product.badge]}`}>{product.badge}</span>
            )}
            {off > 0 && <span className="rounded-full bg-white px-2.5 py-1 text-xs font-bold text-blood">-{off}%</span>}
          </div>
          <p className="text-sm font-semibold text-smoke">{product.brand}</p>
          <h1 className="mt-1 font-display text-5xl leading-[0.95] sm:text-6xl">{product.name.toUpperCase()}</h1>
        </div>
        <button
          type="button"
          onClick={() => setLiked((v) => !v)}
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white transition hover:scale-110"
          aria-label={liked ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          aria-pressed={liked}
        >
          <Heart size={20} className={liked ? 'fill-blood text-blood' : ''} />
        </button>
      </div>

      <p className="mt-5 flex items-baseline gap-3">
        <span className="font-display text-4xl">{formatCOP(product.price)}</span>
        {product.compare_at_price && <span className="text-lg text-smoke line-through">{formatCOP(product.compare_at_price)}</span>}
      </p>

      {hasSizes && (
        <div
          ref={sizesRef}
          role="group"
          aria-labelledby="talla-label"
          className={`-mx-3 mt-8 rounded-2xl px-3 py-3 transition ${highlight ? 'bg-blood/10 ring-2 ring-blood' : ''}`}
        >
          <div className="mb-3 flex items-center justify-between">
            <p id="talla-label" className="text-sm font-bold">
              Talla{variant && <span className="font-normal text-smoke"> · {variant.size}</span>}
            </p>
            {guide && (
              <button type="button" onClick={() => setGuideOpen(true)} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline underline-offset-4 hover:text-blood">
                <Ruler size={15} /> Guía de tallas
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  setVariantId(v.id)
                  setHighlight(false)
                }}
                disabled={v.stock === 0}
                aria-pressed={v.id === variantId}
                aria-label={v.stock === 0 ? `Talla ${v.size}, agotada` : `Talla ${v.size}`}
                className={`h-12 min-w-14 rounded-xl px-3 text-sm font-bold transition disabled:cursor-not-allowed disabled:text-smoke/50 disabled:line-through ${
                  v.id === variantId ? 'bg-ink text-bone' : 'bg-white hover:bg-ink/10'
                }`}
              >
                {v.size}
              </button>
            ))}
          </div>
          {highlight && <p className="mt-3 text-sm font-bold text-blood" role="alert">Elige una talla para continuar</p>}
        </div>
      )}

      {variant && variant.stock <= 2 && (
        <p className="mt-4 text-sm font-bold text-blood">¡Últimas {variant.stock} {variant.stock === 1 ? 'unidad' : 'unidades'}!</p>
      )}

      <div className="mt-8 flex flex-col gap-3">
        <button
          type="button"
          onClick={addToCart}
          disabled={soldOut}
          className="flex h-14 items-center justify-center gap-2 rounded-full bg-ink font-bold text-bone transition hover:bg-blood disabled:cursor-not-allowed disabled:bg-smoke"
        >
          {!soldOut && <Plus size={18} />} {addLabel}
        </button>
        <a
          href={whatsappLink(whatsappText)}
          target="_blank"
          rel="noreferrer"
          className="flex h-14 items-center justify-center gap-2 rounded-full border-2 border-ink font-bold transition hover:bg-ink hover:text-bone"
        >
          {soldOut ? 'Avisarme cuando llegue' : 'Pedir por WhatsApp'}
        </a>
      </div>

      {variant && <p className="mt-3 text-xs text-smoke">SKU {variant.sku}</p>}

      <div className="mt-10 border-t border-ink/10">
        <p className="py-6 text-[15px] leading-relaxed text-smoke">{product.description}</p>
        <Details title="Envíos y cambios">
          <ul className="list-disc space-y-1 pl-5">
            {productInfo.shipping.map((t) => <li key={t}>{fill(t)}</li>)}
          </ul>
        </Details>
        <Details title="Medios de pago">{fill(productInfo.payment)}</Details>
      </div>

      {/* Barra fija inferior en móvil */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-4 border-t border-ink/10 bg-bone/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs text-smoke">{product.name}{variant && hasSizes ? ` · ${variant.size}` : ''}</p>
          <p className="font-extrabold">{formatCOP(product.price)}</p>
        </div>
        <button
          type="button"
          onClick={addToCart}
          disabled={soldOut}
          className="h-12 shrink-0 rounded-full bg-ink px-6 text-sm font-bold text-bone transition hover:bg-blood disabled:bg-smoke"
        >
          {soldOut ? 'Agotado' : variant ? 'Agregar' : 'Elegir talla'}
        </button>
      </div>

      {guideOpen && guide && (
        <BottomSheet onClose={closeGuide} title={<h2 className="font-display text-3xl">GUÍA DE TALLAS</h2>}>
          <p className="mt-4 font-bold">{guide.title}</p>
          <p className="mt-1 text-sm text-smoke">{guide.note}</p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b-2 border-ink">
                  {guide.headers.map((h) => <th key={h} scope="col" className="py-2 pr-4 font-bold">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {guide.rows.map((row) => (
                  <tr key={row[0]} className="border-b border-ink/10">
                    {row.map((cell, i) => (
                      i === 0
                        ? <th key={i} scope="row" className="py-3 pr-4 font-bold">{cell}</th>
                        : <td key={i} className="py-3 pr-4">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-smoke">Medidas de referencia. ¿Dudas? Escríbenos por WhatsApp y te asesoramos.</p>
        </BottomSheet>
      )}
    </div>
  )
}

function Details({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group border-t border-ink/10 py-5 [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between font-bold">
        {title}
        <ChevronDown size={18} className="transition-transform group-open:rotate-180" />
      </summary>
      <div className="mt-3 text-[15px] leading-relaxed text-smoke">{children}</div>
    </details>
  )
}
