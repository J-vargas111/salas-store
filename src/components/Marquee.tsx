const words = ['Ropa', 'Zapatos', 'Relojes', 'Lociones', 'Accesorios', 'Estilo', 'Calidad']

export default function Marquee() {
  const row = [...words, ...words]
  return (
    <div className="overflow-hidden border-y border-ink bg-blood py-4 text-white" aria-hidden="true">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0">
            {row.map((w, i) => (
              <span key={i} className="flex items-center font-display text-3xl tracking-wide sm:text-4xl">
                <span className="px-6">{w.toUpperCase()}</span>
                <span className="text-ink">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
