'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import ProductCard from '@/components/ProductCard'
import SectionTitle from '@/components/SectionTitle'
import type { Category, Product } from '@/types'

interface Props {
  products: Product[]
  categories: Category[]
}

const MAX_ITEMS = 8

export default function ProductGrid({ products, categories }: Props) {
  const [active, setActive] = useState<string>('todo')
  const tabs = [{ id: 'todo', name: 'Todo' }, ...categories.map((c) => ({ id: c.id, name: c.name }))]
  const inTab = (id: string) => (id === 'todo' ? products : products.filter((p) => p.category_id === id))
  // La portada muestra pocos productos por pestaña; el resto está en el catálogo.
  const list = inTab(active).slice(0, MAX_ITEMS)
  const slug = categories.find((c) => c.id === active)?.slug
  const moreHref = slug ? `/categoria/${slug}` : '/tienda'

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
            const on = t.id === active
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={on}
                onClick={() => setActive(t.id)}
                className={`flex h-11 shrink-0 items-center gap-2 rounded-full border-2 px-5 text-sm font-bold transition ${
                  on ? 'border-ink bg-ink text-bone' : 'border-ink/15 hover:border-ink'
                }`}
              >
                {t.name}
                <span className={`text-xs ${on ? 'text-bone/60' : 'text-smoke'}`}>{inTab(t.id).length}</span>
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href={moreHref}
            className="group inline-flex h-14 items-center gap-3 rounded-full border-2 border-ink px-7 font-bold transition hover:bg-ink hover:text-bone"
          >
            Ver todos los productos
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
