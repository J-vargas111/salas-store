import type { MetadataRoute } from 'next'
import { getCategories, getProducts } from '@/lib/catalog'
import { absoluteUrl } from '@/lib/seo'

// Páginas fijas indexables. Carrito, checkout, confirmación, favoritos y cuenta quedan fuera (llevan noindex).
const STATIC_PAGES = [
  '/',
  '/tienda',
  '/nosotros',
  '/contacto',
  '/envios',
  '/cambios-y-devoluciones',
  '/preguntas-frecuentes',
  '/guia-de-tallas',
  '/terminos',
  '/privacidad',
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, products] = await Promise.all([getCategories(), getProducts()])
  return [
    ...STATIC_PAGES.map((path) => ({
      url: absoluteUrl(path),
      changeFrequency: (path === '/' || path === '/tienda' ? 'daily' : 'monthly') as 'daily' | 'monthly',
      priority: path === '/' ? 1 : path === '/tienda' ? 0.9 : 0.4,
    })),
    ...categories.map((c) => ({ url: absoluteUrl(`/categoria/${c.slug}`), changeFrequency: 'daily' as const, priority: 0.8 })),
    ...products.map((p) => ({ url: absoluteUrl(`/producto/${p.slug}`), lastModified: p.created_at, changeFrequency: 'weekly' as const, priority: 0.7 })),
  ]
}
