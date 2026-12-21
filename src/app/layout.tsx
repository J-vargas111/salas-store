import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Anton, Manrope } from 'next/font/google'
import './globals.css'
import AnnouncementBar from '@/components/AnnouncementBar'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CartDrawer from '@/components/CartDrawer'
import WhatsAppButton from '@/components/WhatsAppButton'
import { CartProvider } from '@/context/CartContext'
import { getCategories } from '@/lib/catalog'
import { store } from '@/data/store'

const anton = Anton({ weight: '400', subsets: ['latin'], variable: '--font-anton', display: 'swap' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })

export const metadata: Metadata = {
  title: { default: store.name, template: `%s · ${store.name}` },
  description: `${store.name} — ${store.description}`,
  icons: { icon: '/favicon.svg' },
}

export const viewport: Viewport = {
  themeColor: '#f2ede4',
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const categories = await getCategories()

  return (
    // suppressHydrationWarning: algunas extensiones del navegador agregan atributos a <html>.
    <html lang="es-CO" className={`${anton.variable} ${manrope.variable}`} suppressHydrationWarning>
      <body>
        <CartProvider>
          <AnnouncementBar />
          <Navbar categories={categories} />
          <main>{children}</main>
          <Footer categories={categories} />
          <CartDrawer />
          <WhatsAppButton />
        </CartProvider>
      </body>
    </html>
  )
}
