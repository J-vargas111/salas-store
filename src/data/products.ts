import type { Product } from '../types'

// Catálogo de muestra para la demo. Nombres, marcas y precios son de ejemplo.
export const products: Product[] = [
  { id: 'p1', name: 'Chaqueta Bomber Urban', brand: 'Salas Studio', category: 'ropa', price: 189900, oldPrice: 249900, art: 'jacket', color: '#3b4a3f', bg: '#e4dccd', badge: 'Oferta', sizes: ['S', 'M', 'L', 'XL'] },
  { id: 'p2', name: 'Camiseta Oversize Essential', brand: 'Salas Studio', category: 'ropa', price: 69900, art: 'tee', color: '#111111', bg: '#d9cfbe', badge: 'Top', sizes: ['S', 'M', 'L', 'XL'] },
  { id: 'p3', name: 'Tenis Court Low', brand: 'Street Line', category: 'zapatos', price: 259900, art: 'sneaker', color: '#f7f4ee', bg: '#1b1b1b', badge: 'Nuevo', sizes: ['38', '39', '40', '41', '42', '43'] },
  { id: 'p4', name: 'Reloj Cronógrafo Acero', brand: 'Tempo', category: 'relojes', price: 429900, art: 'watch', color: '#c9a35a', bg: '#2f3b35', badge: 'Top' },
  { id: 'p5', name: 'Loción Noir Intense 100 ml', brand: 'Maison S', category: 'lociones', price: 219900, oldPrice: 269900, art: 'perfume', color: '#1b1b1b', bg: '#efe6d6', badge: 'Oferta' },
  { id: 'p6', name: 'Buzo Hoodie Heavy', brand: 'Salas Studio', category: 'ropa', price: 149900, art: 'hoodie', color: '#7a2b20', bg: '#efe6d6', badge: 'Nuevo', sizes: ['S', 'M', 'L', 'XL'] },
  { id: 'p7', name: 'Bota Chelsea Cuero', brand: 'Norte', category: 'zapatos', price: 319900, art: 'boot', color: '#5a3a24', bg: '#d9cfbe', sizes: ['39', '40', '41', '42', '43'] },
  { id: 'p8', name: 'Gorra Snapback Logo', brand: 'Salas Studio', category: 'accesorios', price: 59900, art: 'cap', color: '#111111', bg: '#e3311d', badge: 'Nuevo' },
  { id: 'p9', name: 'Jean Slim Fit Indigo', brand: 'Denim Co.', category: 'ropa', price: 139900, art: 'jeans', color: '#27406b', bg: '#e4dccd', sizes: ['28', '30', '32', '34', '36'] },
  { id: 'p10', name: 'Reloj Minimal Negro', brand: 'Tempo', category: 'relojes', price: 289900, art: 'watch', color: '#111111', bg: '#d9cfbe' },
  { id: 'p11', name: 'Loción Citrus Wood 50 ml', brand: 'Maison S', category: 'lociones', price: 159900, art: 'perfume', color: '#c9a35a', bg: '#1b1b1b', badge: 'Nuevo' },
  { id: 'p12', name: 'Gafas Aviador Polarizadas', brand: 'Visión', category: 'accesorios', price: 99900, oldPrice: 129900, art: 'glasses', color: '#111111', bg: '#e4dccd', badge: 'Oferta' },
]
