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
import { baseOpenGraph } from '@/lib/seo'

const anton = Anton({ weight: '400', subsets: ['latin'], variable: '--font-anton', display: 'swap' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })

export const metadata: Metadata = {
  title: { default: store.name, template: `%s · ${store.name}` },
  description: `${store.name} — ${store.description}`,
  metadataBase: new URL(store.siteUrl),
  icons: { icon: '/favicon.svg' },
  openGraph: baseOpenGraph,
  twitter: { card: 'summary_large_image' },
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
        <a
          href="#contenido"
          className="sr-only z-[60] rounded-full bg-ink px-5 py-3 font-bold text-bone focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Saltar al contenido
        </a>
        <CartProvider>
          <AnnouncementBar />
          <Navbar categories={categories} />
          <main id="contenido" tabIndex={-1} className="outline-none">{children}</main>
          <Footer categories={categories} />
          <CartDrawer />
          <WhatsAppButton />
        </CartProvider>
      </body>
    </html>
  )
}
