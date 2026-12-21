'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRight, Check } from 'lucide-react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    // TODO: conectar con el servicio de correo (Mailchimp, Klaviyo, etc.)
    setSent(true)
    setEmail('')
  }

  return (
    <section className="bg-blood text-white">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-8 px-4 py-16 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="font-display text-5xl leading-[0.95] sm:text-6xl">10% EN TU PRIMERA COMPRA</h2>
          <p className="mt-3 max-w-md text-white/80">Suscríbete y entérate primero de lanzamientos, ofertas y combos.</p>
        </div>
        {sent ? (
          <p className="flex items-center gap-3 text-lg font-bold">
            <Check /> ¡Listo! Revisa tu correo.
          </p>
        ) : (
          <form onSubmit={submit} className="flex w-full max-w-md gap-2 rounded-full bg-white p-1.5">
            <label htmlFor="nl-email" className="sr-only">Correo electrónico</label>
            <input
              id="nl-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@correo.com"
              className="min-w-0 flex-1 rounded-full bg-transparent px-4 text-base text-ink outline-none placeholder:text-smoke"
            />
            <button className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-ink px-5 font-bold transition hover:bg-coal">
              Suscribirme <ArrowRight size={16} />
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
