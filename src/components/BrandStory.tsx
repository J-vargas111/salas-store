import Link from 'next/link'
import ProductArt from '@/components/ProductArt'

export default function BrandStory() {
  return (
    <section id="nosotros" className="mx-auto max-w-[1320px] px-4 py-20 sm:px-6 lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative grid grid-cols-2 gap-4">
          <div className="flex aspect-[3/4] items-center justify-center rounded-3xl bg-[#d9cfbe]">
            <ProductArt kind="hoodie" color="#111" className="w-[85%]" />
          </div>
          <div className="mt-12 flex aspect-[3/4] items-center justify-center rounded-3xl bg-ink">
            <ProductArt kind="boot" color="#5a3a24" className="w-[85%]" />
          </div>
          <div className="absolute left-1/2 top-1/2 grid h-28 w-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-blood text-center font-display text-lg leading-tight text-white shadow-2xl sm:h-32 sm:w-32">
            SALAS
            <br />
            STORE
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm font-bold text-blood">Sobre nosotros</p>
          <h2 className="font-display text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">
            MÁS QUE UNA
            <br />
            TIENDA, UN ESTILO
          </h2>
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-smoke">
            En Salas Store reunimos todo lo que un hombre necesita para verse bien: desde la camiseta de todos los días
            hasta el reloj y la loción para la ocasión especial. Te asesoramos para que armes tu outfit completo.
          </p>
          <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-smoke">
            Texto de ejemplo: aquí va la historia real de la marca, cómo empezó y qué la hace diferente.
          </p>
          <Link
            href="/tienda"
            className="mt-8 inline-flex h-14 items-center rounded-full border-2 border-ink px-7 font-bold transition hover:bg-ink hover:text-bone"
          >
            Conoce la colección
          </Link>
        </div>
      </div>
    </section>
  )
}
