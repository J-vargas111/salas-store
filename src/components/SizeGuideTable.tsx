import type { SizeGuide } from '@/data/size-guides'

/** Tabla de una guía de tallas. La usan la página de producto y /guia-de-tallas. */
export default function SizeGuideTable({ guide }: { guide: SizeGuide }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">{guide.title}</caption>
        <thead>
          <tr className="border-b-2 border-ink">
            {guide.headers.map((h) => <th key={h} scope="col" className="py-2 pr-4 font-bold">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {guide.rows.map((row) => (
            <tr key={row[0]} className="border-b border-ink/10">
              {row.map((cell, i) =>
                i === 0
                  ? <th key={i} scope="row" className="py-3 pr-4 font-bold">{cell}</th>
                  : <td key={i} className="py-3 pr-4">{cell}</td>,
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
