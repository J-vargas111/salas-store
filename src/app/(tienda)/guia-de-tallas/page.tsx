import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import Link from 'next/link'
import ContentPage from '@/components/ContentPage'
import SizeGuideTable from '@/components/SizeGuideTable'
import { sizeGuides } from '@/data/size-guides'
import { whatsappLink } from '@/data/store'

export const metadata: Metadata = pageMetadata({
  title: 'Guía de tallas',
  description: 'Medidas de referencia para camisetas, buzos, chaquetas, jeans, pantalones y zapatos.',
  path: '/guia-de-tallas',
})

export default function SizeGuidePage() {
  return (
    <ContentPage
      page={{
        title: 'Guía de tallas',
        kicker: 'Ayuda',
        description: '',
        sections: [
          {
            heading: 'Cómo medirte',
            paragraphs: ['Usa un metro de costura y mide sobre ropa ligera. Si estás entre dos tallas, elige la mayor. Las medidas son de referencia y pueden variar un poco según la marca.'],
          },
        ],
      }}
    >
      <div className="mt-10 space-y-12">
        {Object.values(sizeGuides).map((guide) => (
          <div key={guide.title}>
            <h2 className="mb-2 text-xl font-extrabold">{guide.title}</h2>
            <p className="mb-4 text-[16px] leading-relaxed text-smoke">{guide.note}</p>
            <SizeGuideTable guide={guide} />
          </div>
        ))}
      </div>
      <p className="mt-12 rounded-2xl bg-sand px-5 py-4 text-[16px]">
        ¿Dudas con tu talla?{' '}
        <a
          href={whatsappLink('Hola, necesito ayuda para elegir mi talla.')}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold underline underline-offset-4 hover:text-blood"
        >
          Escríbenos por WhatsApp
        </a>{' '}
        o revisa la <Link href="/cambios-y-devoluciones" className="font-bold underline underline-offset-4 hover:text-blood">política de cambios</Link>.
      </p>
    </ContentPage>
  )
}
