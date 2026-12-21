import { INDEXABLE } from '@/lib/seo'

/** Inserta datos estructurados (JSON-LD) en la página. No se publica si el sitio no es indexable. */
export default function JsonLd({ data }: { data: object | object[] }) {
  if (!INDEXABLE) return null
  // Se escapa "<" para que un texto con "</script>" no pueda cerrar la etiqueta.
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
