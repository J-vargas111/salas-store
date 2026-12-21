'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Info } from 'lucide-react'
import Logo from '@/components/Logo'
import { TextField } from '@/components/FormField'
import { DEMO_EMAIL, DEMO_PASSWORD, login, useAdminSession } from '@/lib/admin/session'

/** Login de demo del panel. Solo interfaz: no es seguridad real. */
export default function AdminLogin() {
  const router = useRouter()
  const params = useSearchParams()
  const session = useAdminSession()
  const [error, setError] = useState('')
  // Solo se vuelve a rutas del panel (nunca a otra web).
  const back = params.get('volver')
  const target = back && back.startsWith('/admin') && !back.startsWith('/admin/login') ? back : '/admin'

  useEffect(() => {
    if (session) router.replace(target)
  }, [session, router, target])

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    if (!login(String(data.get('email') ?? ''), String(data.get('password') ?? ''))) {
      setError('Correo o contraseña incorrectos. Usa los datos de demo que aparecen abajo.')
      e.currentTarget.querySelector<HTMLInputElement>('[name=email]')?.focus()
    }
  }

  return (
    <div className="grid min-h-dvh place-items-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex items-center justify-center gap-2">
          <Logo />
          <span className="rounded-md bg-ink px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-bone">Admin</span>
        </div>
        <div className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-8">
          <h1 className="font-display text-3xl">INGRESAR AL PANEL</h1>
          <form onSubmit={submit} noValidate className="mt-6 space-y-4">
            <TextField idPrefix="admin" name="email" type="email" label="Correo" autoComplete="username" error={error || undefined} />
            <TextField idPrefix="admin" name="password" type="password" label="Contraseña" autoComplete="current-password" />
            <button type="submit" className="flex h-12 w-full items-center justify-center rounded-full bg-ink font-bold text-bone transition hover:bg-ink/85">
              Ingresar
            </button>
          </form>
        </div>
        <div className="mt-4 flex items-start gap-3 rounded-2xl bg-sand/70 px-5 py-4 text-sm">
          <Info size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
          <div>
            <p><b>Datos de demo:</b> {DEMO_EMAIL} · {DEMO_PASSWORD}</p>
            <p className="mt-1 text-smoke">Este acceso no es seguro: el inicio de sesión real llega con la fase 7. Los cambios del panel solo se guardan en este navegador.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
