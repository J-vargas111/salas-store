import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import Link from 'next/link'
import { AtSign, Clock, Mail, MapPin, MessageCircle, type LucideIcon } from 'lucide-react'
import ContactForm from '@/components/ContactForm'
import { store, whatsappLink } from '@/data/store'

export const metadata: Metadata = pageMetadata({
  title: 'Contacto',
  description: `Escríbenos por WhatsApp, Instagram o correo. Atendemos ${store.schedule.toLowerCase()}.`,
  path: '/contacto',
})

const channels: { icon: LucideIcon; label: string; value: string; href?: string }[] = [
  { icon: MessageCircle, label: 'WhatsApp', value: store.whatsappLabel, href: whatsappLink(store.whatsappGreeting) },
  { icon: AtSign, label: 'Instagram', value: store.instagram, href: store.instagramUrl },
  { icon: Mail, label: 'Correo', value: store.email, href: `mailto:${store.email}` },
  { icon: MapPin, label: 'Ubicación', value: store.city },
  { icon: Clock, label: 'Horario', value: store.schedule },
]

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-[1320px] px-4 pb-20 pt-10 sm:px-6 lg:pb-28 lg:pt-14">
      <nav aria-label="Ruta de navegación" className="mb-6 text-sm text-smoke">
        <Link href="/" className="transition hover:text-blood">Inicio</Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-ink">Contacto</span>
      </nav>
      <p className="mb-3 text-sm font-bold text-blood">Contacto</p>
      <h1 className="font-display text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">HABLEMOS</h1>
      <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-smoke">
        Te asesoramos con tallas, combinaciones y regalos. La forma más rápida de contactarnos es WhatsApp.
      </p>

      <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-20">
        <ul className="self-start divide-y divide-ink/10 border-y border-ink/10">
          {channels.map(({ icon: Icon, label, value, href }) => {
            const content = (
              <>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-bone">
                  <Icon size={20} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-smoke">{label}</span>
                  <span className="block break-words font-bold">{value}</span>
                </span>
              </>
            )
            return (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-4 py-5 transition hover:text-blood"
                  >
                    {content}
                  </a>
                ) : (
                  <div className="flex items-center gap-4 py-5">{content}</div>
                )}
              </li>
            )
          })}
        </ul>

        <div className="rounded-3xl bg-sand p-6 sm:p-8">
          <h2 className="mb-6 text-2xl font-extrabold">Escríbenos</h2>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
