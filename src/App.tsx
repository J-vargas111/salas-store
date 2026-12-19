import { useState } from 'react'
import AnnouncementBar from './components/AnnouncementBar'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Categories from './components/Categories'
import ProductGrid from './components/ProductGrid'
import GiftBanner from './components/GiftBanner'
import Benefits from './components/Benefits'
import BrandStory from './components/BrandStory'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import WhatsAppButton from './components/WhatsAppButton'
import type { CategoryId } from './types'

export default function App() {
  const [category, setCategory] = useState<CategoryId | 'todo'>('todo')

  return (
    <>
      <AnnouncementBar />
      <Navbar onCategory={setCategory} />
      <main>
        <Hero />
        <Marquee />
        <Categories onCategory={setCategory} />
        <ProductGrid active={category} onChange={setCategory} />
        <GiftBanner />
        <Benefits />
        <BrandStory />
        <Newsletter />
      </main>
      <Footer />
      <CartDrawer />
      <WhatsAppButton />
    </>
  )
}
