import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Catalog from '@/components/Catalog'
import { getCategories, getCategoryBySlug, getFacets, getProducts } from '@/lib/catalog'
import { parseFilters, type SearchParams } from '@/lib/catalog-params'

interface Props {
  params: Promise<{ slug: string }>
  searchParams: Promise<SearchParams>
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

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)
  if (!category) notFound()

  // La categoría es fija: no viene de la URL.
  const filters = { ...parseFilters(await searchParams), categories: undefined }
  const scoped = { ...filters, categories: [slug] }
  const [products, facets] = await Promise.all([getProducts(scoped), getFacets(scoped)])
  const suggestions = products.length ? [] : await getProducts({ categories: [slug], sort: 'novedad', limit: 4 })

  return (
    <Catalog
      basePath={`/categoria/${slug}`}
      title={category.name.toUpperCase()}
      kicker={category.tagline}
      crumb={category.name}
      filters={filters}
      facets={facets}
      products={products}
      suggestions={suggestions}
      fixedCategory
    />
  )
}
