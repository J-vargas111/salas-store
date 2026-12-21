import Link from 'next/link'

export default function AdminNotFound() {
  return (
    <div className="rounded-2xl border border-ink/10 bg-white px-5 py-16 text-center">
      <p className="font-display text-7xl text-blood">404</p>
      <h1 className="mt-2 font-display text-4xl">ESTA SECCIÓN NO EXISTE</h1>
      <Link href="/admin" className="mt-6 inline-flex h-11 items-center rounded-full bg-ink px-5 font-bold text-bone">Ir al resumen</Link>
    </div>
  )
}
