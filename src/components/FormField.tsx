import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'

// Campos de formulario de contacto y cuenta (mismo estilo que el checkout).

const fieldClass = (error?: string) =>
  `w-full rounded-xl border-2 bg-white px-4 text-base outline-none transition focus:border-ink ${error ? 'border-blood' : 'border-ink/15'}`

interface BaseProps {
  name: string
  label: string
  error?: string
  /** Prefijo del id, para que no choquen dos formularios en la misma página. */
  idPrefix: string
}

function Shell({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-blood">{error}</p>}
    </div>
  )
}

export function TextField({ name, label, error, idPrefix, ...rest }: BaseProps & InputHTMLAttributes<HTMLInputElement>) {
  const id = `${idPrefix}-${name}`
  return (
    <Shell id={id} label={label} error={error}>
      <input
        id={id}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`h-12 ${fieldClass(error)}`}
        {...rest}
      />
    </Shell>
  )
}

export function TextAreaField({ name, label, error, idPrefix, ...rest }: BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = `${idPrefix}-${name}`
  return (
    <Shell id={id} label={label} error={error}>
      <textarea
        id={id}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`min-h-32 py-3 ${fieldClass(error)}`}
        {...rest}
      />
    </Shell>
  )
}
