import type { Product, Variant } from '@/types'

// ⚠️ DATOS DE EJEMPLO para la demo: nombres, marcas, precios, descripciones y stock son inventados.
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
const LETRAS = ['S', 'M', 'L', 'XL']
const CINTURA = ['28', '30', '32', '34', '36']
const CALZADO = ['38', '39', '40', '41', '42', '43']

type Base = Omit<Product, 'is_active' | 'images' | 'variants'>

/** Arma un producto de ejemplo activo y sin fotos. */
const product = (base: Base, sizes: string[], stock?: number[]): Product => ({
  ...base,
  is_active: true,
  images: [],
  variants: variants(base.id, sizes, stock),
})

export const products: Product[] = [
  // ── Ropa (c1) ──────────────────────────────────────────────
  product({
    id: 'p1', slug: 'chaqueta-bomber-urban', name: 'Chaqueta Bomber Urban', brand: 'Salas Studio', category_id: 'c1',
    price: 189900, compare_at_price: 249900, color: 'Verde', badge: 'Oferta', created_at: '2026-10-02T10:00:00Z',
    description: 'Bomber de nylon con forro acolchado, cremallera metálica y puños en rib. Ideal para las noches frías.',
    art: { kind: 'jacket', color: '#3b4a3f', bg: '#e4dccd' },
  }, LETRAS, [3, 6, 4, 2]),
  product({
    id: 'p2', slug: 'camiseta-oversize-essential', name: 'Camiseta Oversize Essential', brand: 'Salas Studio', category_id: 'c1',
    price: 69900, color: 'Negro', badge: 'Top', created_at: '2026-08-15T10:00:00Z',
    description: 'Camiseta de algodón pesado con corte oversize y cuello reforzado. Un básico que combina con todo.',
    art: { kind: 'tee', color: '#111111', bg: '#d9cfbe' },
  }, LETRAS, [8, 10, 7, 4]),
  product({
    id: 'p6', slug: 'buzo-hoodie-heavy', name: 'Buzo Hoodie Heavy', brand: 'Salas Studio', category_id: 'c1',
    price: 149900, color: 'Vinotinto', badge: 'Nuevo', created_at: '2026-11-25T10:00:00Z',
    description: 'Hoodie de felpa gruesa con capota forrada y bolsillo canguro. Abriga sin perder estilo.',
    art: { kind: 'hoodie', color: '#7a2b20', bg: '#efe6d6' },
  }, LETRAS, [5, 5, 3, 0]),
  product({
    id: 'p9', slug: 'jean-slim-fit-indigo', name: 'Jean Slim Fit Indigo', brand: 'Denim Co.', category_id: 'c1',
    price: 139900, color: 'Azul', created_at: '2026-05-18T10:00:00Z',
    description: 'Jean slim fit en denim con elastano, lavado índigo y cinco bolsillos.',
    art: { kind: 'jeans', color: '#27406b', bg: '#e4dccd' },
  }, CINTURA, [3, 6, 6, 4, 2]),
  product({
    id: 'p13', slug: 'camiseta-basica-blanca', name: 'Camiseta Básica Blanca', brand: 'Urban Fit', category_id: 'c1',
    price: 49900, color: 'Blanco', created_at: '2026-04-02T10:00:00Z',
    description: 'Camiseta de algodón peinado, corte regular y cuello redondo. Paquete perfecto para el día a día.',
    art: { kind: 'tee', color: '#f7f4ee', bg: '#1b1b1b' },
  }, LETRAS, [10, 12, 9, 6]),
  product({
    id: 'p14', slug: 'camiseta-grafica-street', name: 'Camiseta Gráfica Street', brand: 'Street Line', category_id: 'c1',
    price: 79900, color: 'Gris', badge: 'Nuevo', created_at: '2026-12-10T10:00:00Z',
    description: 'Camiseta con estampado frontal en serigrafía y algodón lavado de tacto suave.',
    art: { kind: 'tee', color: '#6f6a62', bg: '#e4dccd' },
  }, LETRAS, [0, 4, 5, 3]),
  product({
    id: 'p15', slug: 'buzo-hoodie-basico-gris', name: 'Buzo Hoodie Básico', brand: 'Urban Fit', category_id: 'c1',
    price: 119900, compare_at_price: 159900, color: 'Gris', badge: 'Oferta', created_at: '2026-07-01T10:00:00Z',
    description: 'Hoodie de algodón perchado con capota ajustable. Cómodo para cualquier plan.',
    art: { kind: 'hoodie', color: '#8a857c', bg: '#d9cfbe' },
  }, LETRAS, [4, 6, 6, 2]),
  product({
    id: 'p16', slug: 'buzo-hoodie-negro-logo', name: 'Buzo Hoodie Negro Logo', brand: 'Street Line', category_id: 'c1',
    price: 169900, color: 'Negro', created_at: '2026-09-22T10:00:00Z',
    description: 'Hoodie oversize con logo bordado en el pecho y puños reforzados.',
    art: { kind: 'hoodie', color: '#111111', bg: '#e3311d' },
  }, LETRAS, [0, 0, 0, 0]), // agotado a propósito, para probar el estado "Agotado"
  product({
    id: 'p17', slug: 'chaqueta-denim-clasica', name: 'Chaqueta Denim Clásica', brand: 'Denim Co.', category_id: 'c1',
    price: 229900, color: 'Azul', badge: 'Top', created_at: '2026-06-14T10:00:00Z',
    description: 'Chaqueta de jean con botones metálicos y bolsillos de parche. Nunca pasa de moda.',
    art: { kind: 'jacket', color: '#3c5a8a', bg: '#efe6d6' },
  }, LETRAS, [2, 5, 4, 2]),
  product({
    id: 'p18', slug: 'chaqueta-rompevientos-negra', name: 'Chaqueta Rompevientos', brand: 'Norte', category_id: 'c1',
    price: 259900, compare_at_price: 319900, color: 'Negro', badge: 'Oferta', created_at: '2026-03-28T10:00:00Z',
    description: 'Rompevientos liviana e impermeable con capota guardable y bolsillos con cierre.',
    art: { kind: 'jacket', color: '#1b1b1b', bg: '#d9cfbe' },
  }, LETRAS, [3, 4, 0, 2]),
  product({
    id: 'p19', slug: 'jean-recto-negro', name: 'Jean Recto Negro', brand: 'Denim Co.', category_id: 'c1',
    price: 149900, color: 'Negro', created_at: '2026-10-20T10:00:00Z',
    description: 'Jean de corte recto en denim negro rígido. Combina con tenis o botas.',
    art: { kind: 'jeans', color: '#1b1b1b', bg: '#e4dccd' },
  }, CINTURA, [2, 5, 5, 3, 1]),
  product({
    id: 'p20', slug: 'pantalon-cargo-beige', name: 'Pantalón Cargo Beige', brand: 'Urban Fit', category_id: 'c1',
    price: 129900, color: 'Beige', badge: 'Nuevo', created_at: '2026-12-08T10:00:00Z',
    description: 'Pantalón cargo en dril con bolsillos laterales y bota ajustable.',
    art: { kind: 'jeans', color: '#c9b48f', bg: '#1b1b1b' },
  }, CINTURA, [3, 4, 4, 2, 0]),

  // ── Zapatos (c2) ───────────────────────────────────────────
  product({
    id: 'p3', slug: 'tenis-court-low', name: 'Tenis Court Low', brand: 'Street Line', category_id: 'c2',
    price: 259900, color: 'Blanco', badge: 'Nuevo', created_at: '2026-12-01T10:00:00Z',
    description: 'Tenis de caña baja en cuero sintético con suela de caucho. Cómodos para todo el día.',
    art: { kind: 'sneaker', color: '#f7f4ee', bg: '#1b1b1b' },
  }, CALZADO, [2, 4, 5, 5, 3, 1]),
  product({
    id: 'p7', slug: 'bota-chelsea-cuero', name: 'Bota Chelsea Cuero', brand: 'Norte', category_id: 'c2',
    price: 319900, color: 'Café', created_at: '2026-06-05T10:00:00Z',
    description: 'Bota Chelsea en cuero genuino con elásticos laterales y suela antideslizante.',
    art: { kind: 'boot', color: '#5a3a24', bg: '#d9cfbe' },
  }, ['39', '40', '41', '42', '43'], [2, 3, 4, 2, 1]),
  product({
    id: 'p21', slug: 'tenis-runner-negro', name: 'Tenis Runner Negro', brand: 'Urban Fit', category_id: 'c2',
    price: 199900, compare_at_price: 239900, color: 'Negro', badge: 'Oferta', created_at: '2026-08-30T10:00:00Z',
    description: 'Tenis deportivos livianos con malla transpirable y suela amortiguada.',
    art: { kind: 'sneaker', color: '#1b1b1b', bg: '#e4dccd' },
  }, CALZADO, [1, 3, 4, 4, 2, 2]),
  product({
    id: 'p22', slug: 'tenis-retro-gris', name: 'Tenis Retro Gris', brand: 'Street Line', category_id: 'c2',
    price: 279900, color: 'Gris', created_at: '2026-05-05T10:00:00Z',
    description: 'Tenis de inspiración retro en gamuza y malla, con suela gruesa.',
    art: { kind: 'sneaker', color: '#8a857c', bg: '#efe6d6' },
  }, CALZADO, [0, 2, 3, 3, 2, 0]),
  product({
    id: 'p23', slug: 'bota-trabajo-negra', name: 'Bota Worker Negra', brand: 'Norte', category_id: 'c2',
    price: 349900, color: 'Negro', badge: 'Top', created_at: '2026-02-18T10:00:00Z',
    description: 'Bota de cuero engrasado con costura reforzada y suela de tractor.',
    art: { kind: 'boot', color: '#1b1b1b', bg: '#e3311d' },
  }, ['39', '40', '41', '42', '43'], [1, 2, 3, 2, 1]),
  product({
    id: 'p24', slug: 'bota-desert-beige', name: 'Bota Desert Beige', brand: 'Norte', category_id: 'c2',
    price: 289900, color: 'Beige', badge: 'Nuevo', created_at: '2026-11-15T10:00:00Z',
    description: 'Bota desert en gamuza con suela de crepé. Liviana y fácil de combinar.',
    art: { kind: 'boot', color: '#b89a6e', bg: '#1b1b1b' },
  }, ['39', '40', '41', '42', '43'], [2, 2, 3, 3, 1]),

  // ── Relojes (c3) ───────────────────────────────────────────
  product({
    id: 'p4', slug: 'reloj-cronografo-acero', name: 'Reloj Cronógrafo Acero', brand: 'Tempo', category_id: 'c3',
    price: 429900, color: 'Dorado', badge: 'Top', created_at: '2026-07-20T10:00:00Z',
    description: 'Cronógrafo de acero inoxidable con correa de cuero y resistencia al agua de 50 m.',
    art: { kind: 'watch', color: '#c9a35a', bg: '#2f3b35' },
  }, UNICA, [4]),
  product({
    id: 'p10', slug: 'reloj-minimal-negro', name: 'Reloj Minimal Negro', brand: 'Tempo', category_id: 'c3',
    price: 289900, color: 'Negro', created_at: '2026-04-12T10:00:00Z',
    description: 'Reloj de diseño minimalista con caja negra mate y correa de silicona.',
    art: { kind: 'watch', color: '#111111', bg: '#d9cfbe' },
  }, UNICA, [6]),
  product({
    id: 'p25', slug: 'reloj-sport-plateado', name: 'Reloj Sport Plateado', brand: 'Chronos', category_id: 'c3',
    price: 349900, compare_at_price: 399900, color: 'Plateado', badge: 'Oferta', created_at: '2026-09-02T10:00:00Z',
    description: 'Reloj deportivo con bisel giratorio, cristal mineral y resistencia al agua de 100 m.',
    art: { kind: 'watch', color: '#b8b8b8', bg: '#1b1b1b' },
  }, UNICA, [5]),
  product({
    id: 'p26', slug: 'reloj-clasico-cafe', name: 'Reloj Clásico Café', brand: 'Chronos', category_id: 'c3',
    price: 239900, color: 'Café', created_at: '2026-01-25T10:00:00Z',
    description: 'Reloj de vestir con esfera limpia y correa de cuero café. Elegante para la oficina.',
    art: { kind: 'watch', color: '#8b5a35', bg: '#efe6d6' },
  }, UNICA, [3]),
  product({
    id: 'p27', slug: 'reloj-dorado-luxe', name: 'Reloj Dorado Luxe', brand: 'Tempo', category_id: 'c3',
    price: 549900, color: 'Dorado', badge: 'Nuevo', created_at: '2026-12-12T10:00:00Z',
    description: 'Reloj de acero con acabado dorado, cristal de zafiro y movimiento automático.',
    art: { kind: 'watch', color: '#d4af37', bg: '#111111' },
  }, UNICA, [2]),

  // ── Lociones (c4) ──────────────────────────────────────────
  product({
    id: 'p5', slug: 'locion-noir-intense-100-ml', name: 'Loción Noir Intense 100 ml', brand: 'Maison S', category_id: 'c4',
    price: 219900, compare_at_price: 269900, color: 'Negro', badge: 'Oferta', created_at: '2026-09-10T10:00:00Z',
    description: 'Fragancia amaderada y especiada, de larga duración. Notas de pimienta negra, cuero y vainilla.',
    art: { kind: 'perfume', color: '#1b1b1b', bg: '#efe6d6' },
  }, UNICA, [9]),
  product({
    id: 'p11', slug: 'locion-citrus-wood-50-ml', name: 'Loción Citrus Wood 50 ml', brand: 'Maison S', category_id: 'c4',
    price: 159900, color: 'Dorado', badge: 'Nuevo', created_at: '2026-11-30T10:00:00Z',
    description: 'Fragancia fresca con notas de bergamota, cedro y almizcle. Perfecta para el día.',
    art: { kind: 'perfume', color: '#c9a35a', bg: '#1b1b1b' },
  }, UNICA, [7]),
  product({
    id: 'p28', slug: 'locion-ocean-blue-100-ml', name: 'Loción Ocean Blue 100 ml', brand: 'Aroma Lab', category_id: 'c4',
    price: 129900, color: 'Azul', created_at: '2026-06-28T10:00:00Z',
    description: 'Fragancia acuática y fresca con notas marinas, lavanda y menta.',
    art: { kind: 'perfume', color: '#27406b', bg: '#e4dccd' },
  }, UNICA, [8]),
  product({
    id: 'p29', slug: 'locion-oud-reserve-100-ml', name: 'Loción Oud Reserve 100 ml', brand: 'Maison S', category_id: 'c4',
    price: 329900, color: 'Vinotinto', badge: 'Top', created_at: '2026-03-15T10:00:00Z',
    description: 'Fragancia oriental intensa con oud, rosa y ámbar. Para la noche.',
    art: { kind: 'perfume', color: '#7a2b20', bg: '#d9cfbe' },
  }, UNICA, [3]),
  product({
    id: 'p30', slug: 'locion-sport-fresh-50-ml', name: 'Loción Sport Fresh 50 ml', brand: 'Aroma Lab', category_id: 'c4',
    price: 89900, compare_at_price: 109900, color: 'Verde', badge: 'Oferta', created_at: '2026-10-05T10:00:00Z',
    description: 'Fragancia cítrica y energizante con notas de limón, jengibre y vetiver.',
    art: { kind: 'perfume', color: '#3b4a3f', bg: '#efe6d6' },
  }, UNICA, [10]),

  // ── Accesorios (c5) ────────────────────────────────────────
  product({
    id: 'p8', slug: 'gorra-snapback-logo', name: 'Gorra Snapback Logo', brand: 'Salas Studio', category_id: 'c5',
    price: 59900, color: 'Negro', badge: 'Nuevo', created_at: '2026-12-05T10:00:00Z',
    description: 'Gorra snapback con visera plana, logo bordado y cierre ajustable.',
    art: { kind: 'cap', color: '#111111', bg: '#e3311d' },
  }, UNICA, [12]),
  product({
    id: 'p12', slug: 'gafas-aviador-polarizadas', name: 'Gafas Aviador Polarizadas', brand: 'Visión', category_id: 'c5',
    price: 99900, compare_at_price: 129900, color: 'Negro', badge: 'Oferta', created_at: '2026-03-08T10:00:00Z',
    description: 'Gafas estilo aviador con lentes polarizados y protección UV400.',
    art: { kind: 'glasses', color: '#111111', bg: '#e4dccd' },
  }, UNICA, [10]),
  product({
    id: 'p31', slug: 'gorra-dad-hat-beige', name: 'Gorra Dad Hat Beige', brand: 'Street Line', category_id: 'c5',
    price: 54900, color: 'Beige', created_at: '2026-07-12T10:00:00Z',
    description: 'Gorra de visera curva en algodón lavado con correa ajustable.',
    art: { kind: 'cap', color: '#c9b48f', bg: '#1b1b1b' },
  }, UNICA, [9]),
  product({
    id: 'p32', slug: 'gafas-wayfarer-doradas', name: 'Gafas Wayfarer Doradas', brand: 'Visión', category_id: 'c5',
    price: 119900, color: 'Dorado', badge: 'Nuevo', created_at: '2026-11-20T10:00:00Z',
    description: 'Gafas de marco metálico dorado con lentes degradados y protección UV400.',
    art: { kind: 'glasses', color: '#c9a35a', bg: '#2f3b35' },
  }, UNICA, [6]),
]
