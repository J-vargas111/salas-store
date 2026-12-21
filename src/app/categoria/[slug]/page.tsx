import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ProductCard from '@/components/ProductCard'
import SectionTitle from '@/components/SectionTitle'
import { getCategories, getCategoryBySlug, getProducts } from '@/lib/catalog'

// Versión básica del catálogo por categoría (fase 1).
// Filtros, orden y búsqueda se agregan en la fase 2.

interface Props {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export async function generateStaticParams() {
  const categories = await getCategories()
  return categories.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)
  return category ? { title: category.name, description: category.tagline } : {}
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)
  if (!category) notFound()

  const products = await getProducts({ category: slug })

  return (
    <section className="bg-sand/60">
      <div className="mx-auto max-w-[1320px] px-4 pb-20 pt-10 sm:px-6 lg:pb-28 lg:pt-14">
        <nav aria-label="Ruta de navegación" className="mb-6 text-sm text-smoke">
          <Link href="/" className="transition hover:text-blood">Inicio</Link>
          <span className="mx-2">/</span>
          <span className="font-semibold text-ink">{category.name}</span>
        </nav>

        <SectionTitle
          kicker={category.tagline}
          title={category.name.toUpperCase()}
          action={
            <p className="text-sm text-smoke">
              {products.length} {products.length === 1 ? 'producto' : 'productos'}
            </p>
          }
        />

        {products.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <p className="py-20 text-center text-smoke">Pronto tendremos productos en esta categoría.</p>
        )}
      </div>
    </section>
  )
}
