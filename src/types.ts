// Tipos con la misma forma que tendrán las tablas en Supabase (ver docs/ESQUEMA.md).
// Los campos van en snake_case para que coincidan con las columnas.

export type ArtKind =
  | 'tee' | 'hoodie' | 'jacket' | 'jeans'
  | 'sneaker' | 'boot'
  | 'watch' | 'perfume'
  | 'cap' | 'glasses'

/**
 * Ilustración SVG temporal para la demo. No existe en la base de datos:
 * se elimina cuando lleguen las fotos reales del cliente.
 */
export interface ProductArtData {
  kind: ArtKind
  /** Color principal de la ilustración (hex). */
  color: string
  /** Color de fondo de la tarjeta (hex). */
  bg: string
}

export interface Category {
  id: string
  slug: string
  name: string
  tagline: string
  /** Orden en menús y en la portada. */
  position: number
  art: ProductArtData
}

export interface ProductImage {
  id: string
  url: string
  alt: string
  position: number
}

export interface Variant {
  id: string
  /** Talla. Los productos sin talla tienen una sola variante 'Única'. */
  size: string
  stock: number
  sku: string
}

export type Badge = 'Nuevo' | 'Top' | 'Oferta'

export interface Product {
  id: string
  slug: string
  name: string
  brand: string
  category_id: string
  /** Precio en pesos colombianos (entero). */
  price: number
  /** Precio anterior, para mostrar el descuento. */
  compare_at_price?: number
  description: string
  /** Nombre del color, usado en filtros (ej. "Negro"). */
  color: string
  badge?: Badge
  is_active: boolean
  /** Fecha ISO 8601. */
  created_at: string
  /** Vacío mientras no haya fotos: se muestra `art`. */
  images: ProductImage[]
  variants: Variant[]
  art: ProductArtData
}

/**
 * Línea del carrito: copia de los datos del producto en el momento de agregarlo.
 * Lista para guardarse en localStorage y, más adelante, en `order_items`.
 */
export interface CartItem {
  variant_id: string
  product_id: string
  slug: string
  name: string
  price: number
  size: string
  image?: string
  art: ProductArtData
  /** Stock de la talla al agregarla: la cantidad no puede superarlo. */
  stock: number
  qty: number
}
