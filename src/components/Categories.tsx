import { ArrowUpRight } from 'lucide-react'
import ProductArt from './ProductArt'
import SectionTitle from './SectionTitle'
import { categories } from '../data/categories'
import type { CategoryId } from '../types'

interface Props {
  onCategory: (id: CategoryId) => void
}

// Layout bento: la primera categoría ocupa más espacio en escritorio.
const spans = [
  'sm:col-span-2 lg:col-span-2 lg:row-span-2',
  'lg:col-span-1',
  'lg:col-span-1',
  'lg:col-span-1',
  'lg:col-span-1',
]

export default function Categories({ onCategory }: Props) {
  const choose = (id: CategoryId) => {
    onCategory(id)
    document.getElementById('productos')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="categorias" className="mx-auto max-w-[1320px] px-4 py-20 sm:px-6 lg:py-28">
      <SectionTitle kicker="Explora por categoría" title={<>TODO LO QUE<br />NECESITAS</>} />
      <div className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[260px] lg:grid-cols-4">
        {categories.map((c, i) => {
          const dark = ['#1b1b1b', '#2f3b35', '#e3311d'].includes(c.bg)
          return (
            <button
              key={c.id}
              onClick={() => choose(c.id)}
              style={{ backgroundColor: c.bg }}
              className={`group relative overflow-hidden rounded-3xl p-6 text-left ${spans[i]}`}
            >
              <div className={`relative z-10 ${dark ? 'text-bone' : 'text-ink'}`}>
                <h3 className={`font-display leading-none ${i === 0 ? 'text-6xl lg:text-8xl' : 'text-4xl'}`}>
                  {c.name.toUpperCase()}
                </h3>
                <p className={`mt-2 max-w-[18ch] text-sm ${dark ? 'text-bone/70' : 'text-ink/60'}`}>{c.tagline}</p>
              </div>
              <ProductArt
                kind={c.art}
                color={c.color}
                className={`absolute transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${
                  i === 0 ? '-bottom-6 -right-8 w-[52%] lg:-right-10 lg:w-[64%]' : '-bottom-4 -right-4 w-[58%]'
                }`}
              />
              <span
                className={`absolute bottom-5 left-6 z-10 grid h-11 w-11 place-items-center rounded-full transition group-hover:bg-blood group-hover:text-white ${
                  dark ? 'bg-bone text-ink' : 'bg-ink text-bone'
                }`}
              >
                <ArrowUpRight size={18} />
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
