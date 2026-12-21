'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { Info } from 'lucide-react'
import { TextField } from '@/components/FormField'

type Mode = 'ingresar' | 'registro'
type Field = 'name' | 'email' | 'password' | 'terms'
type Errors = Partial<Record<Field, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/**
 * Formularios de ingreso y registro. SOLO INTERFAZ: valida los campos y avisa que las cuentas
 * se activan en la fase 7 (Supabase Auth). No simula un inicio de sesión.
 */
export default function AuthForm({ mode }: { mode: Mode }) {
  const [errors, setErrors] = useState<Errors>({})
  const [notice, setNotice] = useState(false)
  const register = mode === 'registro'

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const v = (k: Field) => String(data.get(k) ?? '').trim()
    const found: Errors = {}
    if (register && !v('name')) found.name = 'Escribe tu nombre.'
    if (!EMAIL.test(v('email'))) found.email = 'Escribe un correo válido, ej. nombre@correo.com.'
    if (register ? v('password').length < 8 : !v('password')) {
      found.password = register ? 'La contraseña debe tener al menos 8 caracteres.' : 'Escribe tu contraseña.'
    }
    if (register && !data.get('terms')) found.terms = 'Debes aceptar los términos y la política de privacidad.'
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      setNotice(false)
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setNotice(true)
  }

  return (
    <div className="mx-auto max-w-md">
      <h1 className="text-center font-display text-5xl leading-[0.95] sm:text-6xl">{register ? 'CREA TU CUENTA' : 'INGRESA'}</h1>
      <p className="mt-3 text-center text-smoke">
        {register ? 'Guarda tus datos de envío y sigue tus pedidos.' : 'Consulta tus pedidos y compra más rápido.'}
      </p>

      <form onSubmit={submit} noValidate className="mt-10 space-y-5">
        {register && <TextField idPrefix={mode} name="name" label="Nombre" autoComplete="name" error={errors.name} />}
        <TextField idPrefix={mode} name="email" type="email" label="Correo" autoComplete="email" error={errors.email} />
        <TextField
          idPrefix={mode}
          name="password"
          type="password"
          label="Contraseña"
          autoComplete={register ? 'new-password' : 'current-password'}
          error={errors.password}
        />
        {register && (
          <div>
            <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm">
              <input
                type="checkbox"
                name="terms"
                aria-invalid={!!errors.terms}
                aria-describedby={errors.terms ? 'registro-terms-error' : undefined}
                className="mt-0.5 h-5 w-5 shrink-0 accent-ink"
              />
              <span>
                Acepto los <Link href="/terminos" className="font-bold underline underline-offset-2">términos y condiciones</Link> y la{' '}
                <Link href="/privacidad" className="font-bold underline underline-offset-2">política de privacidad</Link>.
              </span>
            </label>
            {errors.terms && <p id="registro-terms-error" className="mt-1.5 text-sm font-semibold text-blood">{errors.terms}</p>}
          </div>
        )}
        <button type="submit" className="flex h-14 w-full items-center justify-center rounded-full bg-ink font-bold text-bone transition hover:bg-blood">
          {register ? 'Crear cuenta' : 'Ingresar'}
        </button>
      </form>

      <div role="status" aria-live="polite">
        {notice && (
          <p className="mt-6 flex items-start gap-3 rounded-2xl bg-ink px-5 py-4 text-sm text-bone">
            <Info size={18} className="mt-0.5 shrink-0 text-blood" />
            <span>
              <b>Versión de demostración:</b> las cuentas se activan cuando la tienda esté en línea. Mientras tanto puedes comprar sin cuenta.
            </span>
          </p>
        )}
      </div>

      <p className="mt-8 text-center text-sm">
        {register ? '¿Ya tienes cuenta?' : '¿No tienes cuenta?'}{' '}
        <Link href={register ? '/cuenta' : '/cuenta/registro'} className="font-bold underline underline-offset-4 hover:text-blood">
          {register ? 'Ingresa' : 'Regístrate'}
        </Link>
      </p>
      <p className="mt-3 text-center text-sm text-smoke">
        No necesitas cuenta para comprar. <Link href="/tienda" className="font-semibold underline underline-offset-4 hover:text-blood">Ir a la tienda</Link>
      </p>
    </div>
  )
}
