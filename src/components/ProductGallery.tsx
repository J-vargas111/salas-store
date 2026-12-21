'use client'

import { useState, type UIEvent } from 'react'
import Image from 'next/image'
import ProductArt from '@/components/ProductArt'
import type { ProductArtData, ProductImage } from '@/types'

interface Props {
  name: string
  images: ProductImage[]
  art: ProductArtData
}

/**
 * Vistas temporales mientras no hay fotos: la misma ilustración con otro fondo, zoom y ángulo.
 * Se eliminan cuando el producto tenga `images`.
 */
const ART_VIEWS = [
  { bg: null, className: 'inset-[10%]' },
  { bg: '#e4dccd', className: '-inset-[8%] -rotate-12' },
  { bg: '#1b1b1b', className: 'inset-[18%] rotate-6' },
]

/** Galería del producto: carrusel deslizable en móvil; imagen grande con miniaturas en escritorio. */
export default function ProductGallery({ name, images, art }: Props) {
  const [active, setActive] = useState(0)
  const slides = images.length
    ? images.map((img) => ({ key: img.id, bg: art.bg, image: img, artClass: '' }))
    : ART_VIEWS.map((v, i) => ({ key: `art-${i}`, bg: v.bg ?? art.bg, image: null, artClass: v.className }))

  const slide = (s: (typeof slides)[number], sizes: string) => (
    <div className="relative h-full w-full overflow-hidden" style={{ backgroundColor: s.bg }}>
      {s.image ? (
        <Image src={s.image.url} alt={s.image.alt} fill sizes={sizes} className="object-cover" />
      ) : (
        <ProductArt kind={art.kind} color={art.color} className={`absolute ${s.artClass}`} />
      )}
    </div>
  )

  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    setActive(Math.round(el.scrollLeft / el.clientWidth))
  }

  return (
    <div>
      {/* Móvil: carrusel con scroll-snap */}
      <div className="lg:hidden">
        <div
          onScroll={onScroll}
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory overflow-x-auto sm:mx-0 sm:rounded-3xl"
          role="region"
          aria-roledescription="carrusel"
          aria-label={`Fotos de ${name}`}
        >
          {slides.map((s, i) => (
            <div key={s.key} className="aspect-[4/5] w-full shrink-0 snap-center" role="group" aria-roledescription="diapositiva" aria-label={`Vista ${i + 1} de ${slides.length}`}>
              {slide(s, '100vw')}
            </div>
          ))}
        </div>
        {slides.length > 1 && (
          <div className="mt-4 flex justify-center gap-2" aria-hidden="true">
            {slides.map((s, i) => (
              <span key={s.key} className={`h-2 rounded-full transition-all ${i === active ? 'w-6 bg-ink' : 'w-2 bg-ink/20'}`} />
            ))}
          </div>
        )}
      </div>

      {/* Escritorio: miniaturas + imagen grande */}
      <div className="hidden gap-4 lg:grid lg:grid-cols-[88px_1fr]">
        <div className="flex flex-col gap-3">
          {slides.map((s, i) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Ver vista ${i + 1}`}
              aria-pressed={i === active}
              className={`aspect-[4/5] overflow-hidden rounded-xl border-2 transition ${i === active ? 'border-ink' : 'border-transparent opacity-70 hover:opacity-100'}`}
            >
              {slide(s, '88px')}
            </button>
          ))}
        </div>
        <div className="aspect-[4/5] overflow-hidden rounded-3xl">{slide(slides[active] ?? slides[0], '50vw')}</div>
      </div>
    </div>
  )
}
