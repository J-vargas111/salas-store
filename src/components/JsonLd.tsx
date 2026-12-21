/** Inserta datos estructurados (JSON-LD) en la página. */
export default function JsonLd({ data }: { data: object | object[] }) {
  // Se escapa "<" para que un texto con "</script>" no pueda cerrar la etiqueta.
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
