import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'
import ContentPage from '@/components/ContentPage'
import { faq } from '@/data/content'
import { whatsappLink } from '@/data/store'
import { fillStoreText } from '@/lib/store-text'

export const metadata: Metadata = pageMetadata({
  title: 'Preguntas frecuentes',
  description: 'Respuestas sobre pedidos, envíos, pagos, cambios y tallas.',
  path: '/preguntas-frecuentes',
})

export default function FaqPage() {
  return (
    <ContentPage page={{ title: 'Preguntas frecuentes', kicker: 'Ayuda', description: '', sections: [] }}>
      <div className="mt-10 space-y-10">
        {faq.map((group) => (
          <div key={group.topic}>
            <h2 className="mb-2 text-xl font-extrabold">{group.topic}</h2>
            <div className="divide-y divide-ink/10 border-y border-ink/10">
              {group.items.map((item) => (
                <details key={item.q} className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[16px] font-semibold [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <ChevronDown size={18} className="shrink-0 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="pb-5 text-[16px] leading-relaxed text-smoke">
                    {fillStoreText(item.a)}
                    {item.link && (
                      <>
                        {' '}
                        <Link href={item.link.href} className="font-bold text-ink underline underline-offset-4 hover:text-blood">{item.link.label}</Link>
                      </>
                    )}
                  </p>
                </details>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-12 rounded-2xl bg-sand px-5 py-4 text-[16px]">
        ¿No encontraste tu respuesta?{' '}
        <a
          href={whatsappLink('Hola, tengo una pregunta.')}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold underline underline-offset-4 hover:text-blood"
        >
          Escríbenos por WhatsApp
        </a>
      </p>
    </ContentPage>
  )
}
