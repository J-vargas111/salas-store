// Datos estructurados (JSON-LD) para buscadores. Ver https://schema.org.

import type { Metadata } from 'next'
import { store } from '@/data/store'
import type { Category, Product } from '@/types'

/**
 * ¿Se deja indexar el sitio? Solo con NEXT_PUBLIC_INDEXABLE="true" (producción con dominio y datos reales).
 * Si no: robots.txt bloquea todo, la metadata global lleva noindex/nofollow y no se publica JSON-LD.
 * Se lee al compilar: tras cambiar la variable en Vercel hay que volver a desplegar.
 */
export const INDEXABLE = process.env.NEXT_PUBLIC_INDEXABLE === 'true'

/** URL absoluta a partir de una ruta del sitio. */
export const absoluteUrl = (path = '/') => new URL(path, store.siteUrl).toString()

/** Imagen por defecto (la Open Graph generada) mientras no haya fotos reales. */
const DEFAULT_IMAGE = absoluteUrl('/opengraph-image')

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ClothingStore',
    '@id': absoluteUrl('/#tienda'),
    name: store.name,
    description: store.description,
    url: absoluteUrl('/'),
    image: DEFAULT_IMAGE,
    email: store.email,
    telephone: `+${store.whatsapp}`,
    address: { '@type': 'PostalAddress', addressCountry: 'CO' },
    sameAs: [store.instagramUrl],
  }
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: store.name,
    url: absoluteUrl('/'),
    inLanguage: 'es-CO',
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${absoluteUrl('/tienda')}?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function productJsonLd(product: Product, category?: Category) {
  const inStock = product.variants.some((v) => v.stock > 0)
  const images = product.images.length ? product.images.map((img) => absoluteUrl(img.url)) : [DEFAULT_IMAGE]
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    sku: product.variants[0]?.sku,
    image: images,
    color: product.color,
    category: category?.name,
    brand: { '@type': 'Brand', name: product.brand },
    offers: {
      '@type': 'Offer',
      url: absoluteUrl(`/producto/${product.slug}`),
      price: product.price,
      priceCurrency: 'COP',
      availability: inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@type': 'Organization', name: store.name, url: absoluteUrl('/') },
    },
  }
}

interface PageMetaInput {
  title: string
  description: string
  /** Ruta canónica (sin filtros ni parámetros). */
  path: string
  /** Imagen para redes. Por defecto, la imagen Open Graph general del sitio. */
  image?: { url: string; alt: string }
}

const OG_IMAGE = { url: '/opengraph-image', width: 1200, height: 630, alt: `${store.name}: ${store.description}` }

/** Metadata de una página indexable: título, descripción, URL canónica y Open Graph. */
export function pageMetadata({ title, description, path, image }: PageMetaInput): Metadata {
  // La imagen se repite en cada página: al definir openGraph aquí, Next no hereda la del layout.
  const images = [image ?? OG_IMAGE]
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...baseOpenGraph, title: `${title} · ${store.name}`, description, url: path, images },
    twitter: { card: 'summary_large_image', title: `${title} · ${store.name}`, description, images },
  }
}

/** Open Graph común (se repite en cada página porque Next reemplaza el objeto completo, no lo mezcla). */
export const baseOpenGraph = {
  siteName: store.name,
  locale: 'es_CO',
  type: 'website' as const,
}
