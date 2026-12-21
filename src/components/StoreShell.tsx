import type { ReactNode } from 'react'
import AnnouncementBar from '@/components/AnnouncementBar'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CartDrawer from '@/components/CartDrawer'
import WhatsAppButton from '@/components/WhatsAppButton'
import { CartProvider } from '@/context/CartContext'
import { getCategories } from '@/lib/catalog'

/**
 * Marco de la tienda: anuncios, navbar, footer, carrito y WhatsApp.
 * Lo usan el layout de `(tienda)` y la 404 de la raíz (URLs que no existen),
 * para que esa página también se vea dentro de la tienda.
 */
export default async function StoreShell({ children }: { children: ReactNode }) {
  const categories = await getCategories()
  return (
    <CartProvider>
      <AnnouncementBar />
      <Navbar categories={categories} />
      <main id="contenido" tabIndex={-1} className="outline-none">{children}</main>
      <Footer categories={categories} />
      <CartDrawer />
      <WhatsAppButton />
    </CartProvider>
  )
}
