import type { Product, Variant } from '../types'

// Catálogo de muestra para la demo. Nombres, marcas, precios y stock son de ejemplo.
// Hoy son datos locales; en la fase 7 vienen de las tablas `products`, `product_variants`
// y `product_images` de Supabase.

/** Crea las variantes de un producto a partir de sus tallas y un stock por talla. */
const variants = (productId: string, sizes: string[], stock: number[] = []): Variant[] =>
  sizes.map((size, i) => ({
    id: `${productId}-${size.toLowerCase()}`,
    size,
    stock: stock[i] ?? 5,
    sku: `SS-${productId.toUpperCase()}-${size.toUpperCase()}`,
  }))

const UNICA = ['Única']

export const products: Product[] = [
  {
    id: 'p1', slug: 'chaqueta-bomber-urban', name: 'Chaqueta Bomber Urban', brand: 'Salas Studio', category_id: 'c1',
    price: 189900, compare_at_price: 249900, color: 'Verde', badge: 'Oferta', is_active: true, created_at: '2026-10-02T10:00:00Z',
    description: 'Bomber de nylon con forro acolchado, cremallera metálica y puños en rib. Ideal para las noches frías.',
    images: [], variants: variants('p1', ['S', 'M', 'L', 'XL'], [3, 6, 4, 2]),
    art: { kind: 'jacket', color: '#3b4a3f', bg: '#e4dccd' },
  },
  {
    id: 'p2', slug: 'camiseta-oversize-essential', name: 'Camiseta Oversize Essential', brand: 'Salas Studio', category_id: 'c1',
    price: 69900, color: 'Negro', badge: 'Top', is_active: true, created_at: '2026-08-15T10:00:00Z',
    description: 'Camiseta de algodón pesado con corte oversize y cuello reforzado. Un básico que combina con todo.',
    images: [], variants: variants('p2', ['S', 'M', 'L', 'XL'], [8, 10, 7, 4]),
    art: { kind: 'tee', color: '#111111', bg: '#d9cfbe' },
  },
  {
    id: 'p3', slug: 'tenis-court-low', name: 'Tenis Court Low', brand: 'Street Line', category_id: 'c2',
    price: 259900, color: 'Blanco', badge: 'Nuevo', is_active: true, created_at: '2026-12-01T10:00:00Z',
    description: 'Tenis de caña baja en cuero sintético con suela de caucho. Cómodos para todo el día.',
    images: [], variants: variants('p3', ['38', '39', '40', '41', '42', '43'], [2, 4, 5, 5, 3, 1]),
    art: { kind: 'sneaker', color: '#f7f4ee', bg: '#1b1b1b' },
  },
  {
    id: 'p4', slug: 'reloj-cronografo-acero', name: 'Reloj Cronógrafo Acero', brand: 'Tempo', category_id: 'c3',
    price: 429900, color: 'Dorado', badge: 'Top', is_active: true, created_at: '2026-07-20T10:00:00Z',
    description: 'Cronógrafo de acero inoxidable con correa de cuero y resistencia al agua de 50 m.',
    images: [], variants: variants('p4', UNICA, [4]),
    art: { kind: 'watch', color: '#c9a35a', bg: '#2f3b35' },
  },
  {
    id: 'p5', slug: 'locion-noir-intense-100-ml', name: 'Loción Noir Intense 100 ml', brand: 'Maison S', category_id: 'c4',
    price: 219900, compare_at_price: 269900, color: 'Negro', badge: 'Oferta', is_active: true, created_at: '2026-09-10T10:00:00Z',
    description: 'Fragancia amaderada y especiada, de larga duración. Notas de pimienta negra, cuero y vainilla.',
    images: [], variants: variants('p5', UNICA, [9]),
    art: { kind: 'perfume', color: '#1b1b1b', bg: '#efe6d6' },
  },
  {
    id: 'p6', slug: 'buzo-hoodie-heavy', name: 'Buzo Hoodie Heavy', brand: 'Salas Studio', category_id: 'c1',
    price: 149900, color: 'Vinotinto', badge: 'Nuevo', is_active: true, created_at: '2026-11-25T10:00:00Z',
    description: 'Hoodie de felpa gruesa con capota forrada y bolsillo canguro. Abriga sin perder estilo.',
    images: [], variants: variants('p6', ['S', 'M', 'L', 'XL'], [5, 5, 3, 0]),
    art: { kind: 'hoodie', color: '#7a2b20', bg: '#efe6d6' },
  },
  {
    id: 'p7', slug: 'bota-chelsea-cuero', name: 'Bota Chelsea Cuero', brand: 'Norte', category_id: 'c2',
    price: 319900, color: 'Café', is_active: true, created_at: '2026-06-05T10:00:00Z',
    description: 'Bota Chelsea en cuero genuino con elásticos laterales y suela antideslizante.',
    images: [], variants: variants('p7', ['39', '40', '41', '42', '43'], [2, 3, 4, 2, 1]),
    art: { kind: 'boot', color: '#5a3a24', bg: '#d9cfbe' },
  },
  {
    id: 'p8', slug: 'gorra-snapback-logo', name: 'Gorra Snapback Logo', brand: 'Salas Studio', category_id: 'c5',
    price: 59900, color: 'Negro', badge: 'Nuevo', is_active: true, created_at: '2026-12-05T10:00:00Z',
    description: 'Gorra snapback con visera plana, logo bordado y cierre ajustable.',
    images: [], variants: variants('p8', UNICA, [12]),
    art: { kind: 'cap', color: '#111111', bg: '#e3311d' },
  },
  {
    id: 'p9', slug: 'jean-slim-fit-indigo', name: 'Jean Slim Fit Indigo', brand: 'Denim Co.', category_id: 'c1',
    price: 139900, color: 'Azul', is_active: true, created_at: '2026-05-18T10:00:00Z',
    description: 'Jean slim fit en denim con elastano, lavado índigo y cinco bolsillos.',
    images: [], variants: variants('p9', ['28', '30', '32', '34', '36'], [3, 6, 6, 4, 2]),
    art: { kind: 'jeans', color: '#27406b', bg: '#e4dccd' },
  },
  {
    id: 'p10', slug: 'reloj-minimal-negro', name: 'Reloj Minimal Negro', brand: 'Tempo', category_id: 'c3',
    price: 289900, color: 'Negro', is_active: true, created_at: '2026-04-12T10:00:00Z',
    description: 'Reloj de diseño minimalista con caja negra mate y correa de silicona.',
    images: [], variants: variants('p10', UNICA, [6]),
    art: { kind: 'watch', color: '#111111', bg: '#d9cfbe' },
  },
  {
    id: 'p11', slug: 'locion-citrus-wood-50-ml', name: 'Loción Citrus Wood 50 ml', brand: 'Maison S', category_id: 'c4',
    price: 159900, color: 'Dorado', badge: 'Nuevo', is_active: true, created_at: '2026-11-30T10:00:00Z',
    description: 'Fragancia fresca con notas de bergamota, cedro y almizcle. Perfecta para el día.',
    images: [], variants: variants('p11', UNICA, [7]),
    art: { kind: 'perfume', color: '#c9a35a', bg: '#1b1b1b' },
  },
  {
    id: 'p12', slug: 'gafas-aviador-polarizadas', name: 'Gafas Aviador Polarizadas', brand: 'Visión', category_id: 'c5',
    price: 99900, compare_at_price: 129900, color: 'Negro', badge: 'Oferta', is_active: true, created_at: '2026-03-08T10:00:00Z',
    description: 'Gafas estilo aviador con lentes polarizados y protección UV400.',
    images: [], variants: variants('p12', UNICA, [10]),
    art: { kind: 'glasses', color: '#111111', bg: '#e4dccd' },
  },
]
