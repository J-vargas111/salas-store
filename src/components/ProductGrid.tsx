import ProductCard from './ProductCard'
import SectionTitle from './SectionTitle'
import { categories } from '../data/categories'
import { products } from '../data/products'
import type { CategoryId } from '../types'

interface Props {
  active: CategoryId | 'todo'
  onChange: (id: CategoryId | 'todo') => void
}

const tabs: { id: CategoryId | 'todo'; name: string }[] = [{ id: 'todo', name: 'Todo' }, ...categories]

export default function ProductGrid({ active, onChange }: Props) {
  const list = active === 'todo' ? products : products.filter((p) => p.category === active)

  return (
    <section id="productos" className="bg-sand/60">
      <div className="mx-auto max-w-[1320px] px-4 py-20 sm:px-6 lg:py-28">
        <SectionTitle
          kicker="Lo más buscado"
          title={<>DESTACADOS<br />DE LA SEMANA</>}
          action={<p className="text-sm text-smoke">Productos y precios de muestra</p>}
        />

        <div className="no-scrollbar -mx-4 mb-10 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist">
          {tabs.map((t) => {
            const count = t.id === 'todo' ? products.length : products.filter((p) => p.category === t.id).length
            const on = t.id === active
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={on}
                onClick={() => onChange(t.id)}
                className={`flex h-11 shrink-0 items-center gap-2 rounded-full border-2 px-5 text-sm font-bold transition ${
                  on ? 'border-ink bg-ink text-bone' : 'border-ink/15 hover:border-ink'
                }`}
              >
                {t.name}
                <span className={`text-xs ${on ? 'text-bone/60' : 'text-smoke'}`}>{count}</span>
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
