'use client'

import { useState, type FormEvent } from 'react'
import { MessageCircle } from 'lucide-react'
import { TextAreaField, TextField } from '@/components/FormField'
import { whatsappLink } from '@/data/store'

type Errors = Partial<Record<'name' | 'message', string>>

/**
 * Formulario de contacto. No hay backend de correo: al enviar, abre WhatsApp con el mensaje armado.
 */
export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({})

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    const found: Errors = {}
    if (!name) found.name = 'Escribe tu nombre.'
    if (message.length < 5) found.message = 'Escribe tu mensaje.'
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    window.open(whatsappLink(`Hola, soy ${name}. ${message}`), '_blank', 'noopener,noreferrer')
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <TextField idPrefix="contacto" name="name" label="Nombre" autoComplete="name" error={errors.name} />
      <TextAreaField idPrefix="contacto" name="message" label="Mensaje" error={errors.message} />
      <button type="submit" className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-ink font-bold text-bone transition hover:bg-blood">
        <MessageCircle size={19} /> Enviar por WhatsApp
      </button>
      <p className="text-center text-sm text-smoke">Se abre WhatsApp con tu mensaje listo para enviar.</p>
    </form>
  )
}
