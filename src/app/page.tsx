import Hero from '@/components/Hero'
import Marquee from '@/components/Marquee'
import Categories from '@/components/Categories'
import ProductGrid from '@/components/ProductGrid'
import GiftBanner from '@/components/GiftBanner'
import Benefits from '@/components/Benefits'
import BrandStory from '@/components/BrandStory'
import Newsletter from '@/components/Newsletter'
import { getCategories, getProducts } from '@/lib/catalog'

export default async function HomePage() {
  const [categories, products] = await Promise.all([getCategories(), getProducts({ sort: 'novedad' })])

  return (
    <>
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
