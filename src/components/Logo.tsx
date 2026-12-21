import Link from 'next/link'

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-baseline gap-1.5 leading-none" aria-label="Salas Store, inicio">
      <span className={`font-display text-[28px] tracking-wide sm:text-[32px] ${light ? 'text-bone' : 'text-ink'}`}>
        SALAS
      </span>
      <span className="h-2 w-2 bg-blood transition-transform duration-300 group-hover:rotate-45" />
      <span className={`text-[11px] font-bold tracking-[0.3em] ${light ? 'text-bone/70' : 'text-smoke'}`}>STORE</span>
    </Link>
  )
}
