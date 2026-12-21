import type { Category } from '../types'

// Categorías de la tienda. Hoy son datos locales; en la fase 7 vienen de la tabla `categories`.
export const categories: Category[] = [
  { id: 'c1', slug: 'ropa', name: 'Ropa', tagline: 'Camisetas, buzos, chaquetas y jeans', position: 1, art: { kind: 'jacket', color: '#2a2a2a', bg: '#d9cfbe' } },
  { id: 'c2', slug: 'zapatos', name: 'Zapatos', tagline: 'Tenis y botas para cada plan', position: 2, art: { kind: 'sneaker', color: '#f2ede4', bg: '#1b1b1b' } },
  { id: 'c3', slug: 'relojes', name: 'Relojes', tagline: 'Clásicos, deportivos y de lujo', position: 3, art: { kind: 'watch', color: '#c9a35a', bg: '#2f3b35' } },
  { id: 'c4', slug: 'lociones', name: 'Lociones', tagline: 'Fragancias que dejan huella', position: 4, art: { kind: 'perfume', color: '#e3311d', bg: '#efe6d6' } },
  { id: 'c5', slug: 'accesorios', name: 'Accesorios', tagline: 'Gorras, gafas y más', position: 5, art: { kind: 'cap', color: '#f2ede4', bg: '#e3311d' } },
]
