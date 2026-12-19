export type CategoryId = 'ropa' | 'zapatos' | 'relojes' | 'lociones' | 'accesorios'

export type ArtKind =
  | 'tee' | 'hoodie' | 'jacket' | 'jeans'
  | 'sneaker' | 'boot'
  | 'watch' | 'perfume'
  | 'cap' | 'glasses'

export interface Product {
  id: string
  name: string
  brand: string
  category: CategoryId
  price: number
  oldPrice?: number
  /** Ilustración temporal. Reemplazar por `image` cuando lleguen las fotos reales. */
  art: ArtKind
  color: string
  bg: string
  image?: string
  badge?: 'Nuevo' | 'Top' | 'Oferta'
  sizes?: string[]
}

export interface Category {
  id: CategoryId
  name: string
  tagline: string
  art: ArtKind
  color: string
  bg: string
}

export interface CartItem {
  product: Product
  qty: number
  size?: string
}
