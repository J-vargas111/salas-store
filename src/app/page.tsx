import type { Metadata } from 'next'
import Hero from '@/components/Hero'
import JsonLd from '@/components/JsonLd'
import Marquee from '@/components/Marquee'
import Categories from '@/components/Categories'
import ProductGrid from '@/components/ProductGrid'
import GiftBanner from '@/components/GiftBanner'
import Benefits from '@/components/Benefits'
import BrandStory from '@/components/BrandStory'
import Newsletter from '@/components/Newsletter'
import { getCategories, getProducts } from '@/lib/catalog'
import { baseOpenGraph, organizationJsonLd, websiteJsonLd } from '@/lib/seo'
import { store } from '@/data/store'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: { ...baseOpenGraph, title: store.name, description: store.slogan, url: '/' },
  twitter: { card: 'summary_large_image', title: store.name, description: store.slogan },
}

export default async function HomePage() {
  const [categories, products] = await Promise.all([getCategories(), getProducts({ sort: 'novedad' })])

  return (
    <>
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      <Hero />
      <Marquee />
      <Categories categories={categories} />
      <ProductGrid products={products} categories={categories} />
      <GiftBanner />
      <Benefits />
      <BrandStory />
      <Newsletter />
    </>
  )
}
