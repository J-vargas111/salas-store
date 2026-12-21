import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import Catalog from '@/components/Catalog'
import { getFacets, getProducts } from '@/lib/catalog'
import { parseFilters, type SearchParams } from '@/lib/catalog-params'

export const metadata: Metadata = pageMetadata({
  title: 'Tienda',
  description: 'Todo el catálogo de Salas Store: ropa, zapatos, relojes, lociones y accesorios.',
  path: '/tienda',
})

export default async function ShopPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const filters = parseFilters(await searchParams)
  const [products, facets] = await Promise.all([getProducts(filters), getFacets(filters)])
  const suggestions = products.length ? [] : await getProducts({ sort: 'novedad', limit: 4 })

  return (
    <Catalog
      basePath="/tienda"
      title={filters.search ? 'RESULTADOS' : 'TIENDA'}
      kicker={filters.search ? `Búsqueda: “${filters.search}”` : 'Todo el catálogo'}
      crumb="Tienda"
      filters={filters}
      facets={facets}
      products={products}
      suggestions={suggestions}
    />
  )
}
