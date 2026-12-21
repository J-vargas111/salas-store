import { ArrowRight, MessageCircle } from 'lucide-react'
import Link from 'next/link'
import ProductArt from '@/components/ProductArt'
import { formatCOP } from '@/lib/format'
import { whatsappLink } from '@/data/store'

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-bone">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-4 pb-14 pt-8 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pb-20 lg:pt-12">
        {/* Texto */}
        <div className="animate-rise">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-ink/15 px-3.5 py-1.5 text-[13px] font-semibold">
            <span className="h-1.5 w-1.5 rounded-full bg-blood" />
            Nueva temporada · Diciembre
          </p>
          <h1 className="font-display text-[64px] leading-[0.9] tracking-tight sm:text-[96px] lg:text-[118px] xl:text-[132px]">
            VISTE
            <br />
            CON <span className="relative inline-block">
              CARÁCTER
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 10 Q150 -2 298 8" stroke="#e3311d" strokeWidth="5" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-7 max-w-md text-[17px] leading-relaxed text-smoke">
            Ropa, zapatos, relojes y lociones para el hombre que sabe lo que quiere. Todo tu estilo en un solo lugar.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/tienda"
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-ink px-7 font-bold text-bone transition hover:bg-blood"
            >
              Ver colección
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-14 items-center gap-2.5 rounded-full border-2 border-ink px-7 font-bold transition hover:bg-ink hover:text-bone"
            >
              <MessageCircle size={18} />
              Asesoría por WhatsApp
            </a>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-ink/10 pt-6">
            {[
              ['5', 'Categorías'],
              ['24/7', 'Compra en línea'],
              ['1:1', 'Asesoría personal'],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="font-display text-3xl">{n}</dt>
                <dd className="text-[13px] text-smoke">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Collage */}
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[560px] animate-rise [animation-delay:150ms] lg:max-w-none">
          <div className="absolute inset-0 rounded-[28px] bg-ink" />
          <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-blood sm:h-72 sm:w-72" />
          <span className="pointer-events-none absolute bottom-4 left-5 select-none font-display text-[88px] leading-none text-bone/[0.06] sm:text-[140px]">
            SALAS
          </span>
          <ProductArt kind="jacket" color="#3b4a3f" className="absolute left-1/2 top-[44%] w-[78%] -translate-x-1/2 -translate-y-1/2 drop-shadow-2xl" />

          {/* Tarjeta reloj */}
          <div className="absolute -left-3 top-[9%] w-[34%] rounded-2xl bg-[#2f3b35] p-2 shadow-xl sm:-left-6">
            <ProductArt kind="watch" color="#c9a35a" className="w-full" />
          </div>
          {/* Tarjeta loción */}
          <div className="absolute -right-2 bottom-[22%] w-[30%] rounded-2xl bg-bone p-2 shadow-xl sm:-right-5">
            <ProductArt kind="perfume" color="#1b1b1b" className="w-full" />
          </div>
          {/* Etiqueta producto */}
          <div className="absolute bottom-6 right-6 flex items-center gap-3 rounded-full bg-bone py-2 pl-2 pr-5 shadow-xl">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-blood text-white">
              <ArrowRight size={16} />
            </span>
            <div className="leading-tight">
              <p className="text-[13px] font-bold">Chaqueta Bomber</p>
              <p className="text-[13px] text-smoke">{formatCOP(189900)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
