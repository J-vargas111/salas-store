import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import ProductArt from '@/components/ProductArt'

export default function GiftBanner() {
  return (
    <section id="ofertas" className="bg-ink text-bone">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="mb-4 text-sm font-bold text-blood">Temporada de regalos</p>
          <h2 className="font-display text-6xl leading-[0.92] sm:text-7xl lg:text-[96px]">
            EL REGALO
            <br />
            PERFECTO
            <br />
            <span className="text-blood">PARA ÉL</span>
          </h2>
          <p className="mt-6 max-w-md text-[17px] text-bone/70">
            Combos de reloj + loción, kits de ropa y tarjetas de regalo. Empacamos listo para entregar.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link
              href="/tienda?oferta=1"
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-blood px-7 font-bold text-white transition hover:bg-bone hover:text-ink"
            >
              Ver combos
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <p className="text-sm text-bone/60">
              Hasta <span className="font-display text-2xl text-bone">30%</span> de descuento
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="relative col-span-2 flex aspect-[2/1] items-center justify-center overflow-hidden rounded-3xl bg-[#2f3b35]">
            <ProductArt kind="watch" color="#c9a35a" className="h-[92%]" />
            <span className="absolute left-5 top-5 rounded-full bg-bone px-3 py-1 text-xs font-bold text-ink">Combo</span>
          </div>
          <div className="flex aspect-square items-center justify-center rounded-3xl bg-bone">
            <ProductArt kind="perfume" color="#7a2b20" className="h-[80%]" />
          </div>
          <div className="flex aspect-square items-center justify-center rounded-3xl bg-blood">
            <ProductArt kind="glasses" color="#111" className="h-[80%]" />
          </div>
        </div>
      </div>
    </section>
  )
}
