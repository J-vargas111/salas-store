// ⚠️ PEDIDOS DE EJEMPLO para el panel de demo (/admin/pedidos). Clientes y direcciones inventados.
// Las fechas son relativas ("hace N minutos") para que el resumen del mes siempre tenga datos.
// En la fase 7 se reemplazan por la tabla `orders` de Supabase.

import type { Delivery } from '@/lib/order'
import type { OrderStatus } from '@/lib/order-inbox'

export interface SeedOrderSpec {
  number: string
  minutesAgo: number
  status: OrderStatus
  delivery: Delivery
  payment: string
  customer: {
    firstName: string
    lastName: string
    email: string
    phone: string
    documentType: string
    department: string
    city: string
    address: string
    neighborhood: string
    notes: string
  }
  items: { slug: string; size: string; qty: number }[]
}

const home = (department: string, city: string, address: string, neighborhood = '', notes = '') => ({ department, city, address, neighborhood, notes })
const pickup = { department: '', city: '', address: '', neighborhood: '', notes: '' }
const H = 60
const D = 24 * H

export const seedOrders: SeedOrderSpec[] = [
  {
    number: 'SS-DEMO0012', minutesAgo: 35, status: 'pendiente', delivery: 'domicilio', payment: 'nequi',
    customer: { firstName: 'Andrés', lastName: 'Gómez', email: 'andres.gomez@ejemplo.com', phone: '3001112233', documentType: 'CC', ...home('Antioquia', 'Medellín', 'Calle 33 # 74-12', 'Laureles', 'Portería') },
    items: [{ slug: 'chaqueta-bomber-urban', size: 'M', qty: 1 }, { slug: 'camiseta-basica-blanca', size: 'M', qty: 2 }],
  },
  {
    number: 'SS-DEMO0011', minutesAgo: 3 * H, status: 'pendiente', delivery: 'recoger', payment: 'contra-entrega',
    customer: { firstName: 'Julián', lastName: 'Ramírez', email: 'julian.r@ejemplo.com', phone: '3015556677', documentType: 'CC', ...pickup },
    items: [{ slug: 'reloj-minimal-negro', size: 'Única', qty: 1 }],
  },
  {
    number: 'SS-DEMO0010', minutesAgo: 9 * H, status: 'pagado', delivery: 'domicilio', payment: 'pse',
    customer: { firstName: 'Camilo', lastName: 'Torres', email: 'ctorres@ejemplo.com', phone: '3104445566', documentType: 'CC', ...home('Cundinamarca', 'Bogotá', 'Carrera 15 # 93-40, apto 702', 'Chicó') },
    items: [{ slug: 'tenis-court-low', size: '41', qty: 1 }, { slug: 'gorra-snapback-logo', size: 'Única', qty: 1 }],
  },
  {
    number: 'SS-DEMO0009', minutesAgo: 1 * D + 2 * H, status: 'enviado', delivery: 'domicilio', payment: 'tarjeta',
    customer: { firstName: 'Santiago', lastName: 'Pérez', email: 'santi.perez@ejemplo.com', phone: '3157778899', documentType: 'CC', ...home('Valle del Cauca', 'Cali', 'Avenida 6N # 25-30', 'Granada') },
    items: [{ slug: 'locion-noir-intense-100-ml', size: 'Única', qty: 1 }],
  },
  {
    number: 'SS-DEMO0008', minutesAgo: 2 * D, status: 'enviado', delivery: 'recoger', payment: 'nequi',
    customer: { firstName: 'Mateo', lastName: 'Castro', email: 'mateo.castro@ejemplo.com', phone: '3201234567', documentType: 'CC', ...pickup },
    items: [{ slug: 'jean-slim-fit-indigo', size: '32', qty: 1 }, { slug: 'camiseta-grafica-street', size: 'L', qty: 1 }],
  },
  {
    number: 'SS-DEMO0007', minutesAgo: 3 * D, status: 'entregado', delivery: 'domicilio', payment: 'contra-entrega',
    customer: { firstName: 'Felipe', lastName: 'Rojas', email: 'frojas@ejemplo.com', phone: '3009876543', documentType: 'CC', ...home('Atlántico', 'Barranquilla', 'Calle 84 # 51B-20', 'Alto Prado') },
    items: [{ slug: 'bota-chelsea-cuero', size: '42', qty: 1 }],
  },
  {
    number: 'SS-DEMO0006', minutesAgo: 4 * D, status: 'entregado', delivery: 'domicilio', payment: 'tarjeta',
    customer: { firstName: 'Daniel', lastName: 'Moreno', email: 'daniel.moreno@ejemplo.com', phone: '3112223344', documentType: 'CC', ...home('Santander', 'Bucaramanga', 'Carrera 27 # 36-14', 'Sotomayor') },
    items: [{ slug: 'reloj-cronografo-acero', size: 'Única', qty: 1 }, { slug: 'locion-sport-fresh-50-ml', size: 'Única', qty: 1 }],
  },
  {
    number: 'SS-DEMO0005', minutesAgo: 5 * D, status: 'cancelado', delivery: 'domicilio', payment: 'pse',
    customer: { firstName: 'Sebastián', lastName: 'Vargas', email: 'sebas.v@ejemplo.com', phone: '3168889900', documentType: 'CC', ...home('Risaralda', 'Pereira', 'Calle 14 # 23-45', 'Álamos', 'Llamar antes') },
    items: [{ slug: 'buzo-hoodie-heavy', size: 'XL', qty: 1 }],
  },
  {
    number: 'SS-DEMO0004', minutesAgo: 7 * D, status: 'entregado', delivery: 'recoger', payment: 'nequi',
    customer: { firstName: 'Nicolás', lastName: 'Herrera', email: 'nico.herrera@ejemplo.com', phone: '3053334455', documentType: 'CC', ...pickup },
    items: [{ slug: 'pantalon-cargo-beige', size: '30', qty: 1 }, { slug: 'camiseta-oversize-essential', size: 'M', qty: 1 }],
  },
  {
    number: 'SS-DEMO0003', minutesAgo: 9 * D, status: 'entregado', delivery: 'domicilio', payment: 'tarjeta',
    customer: { firstName: 'Alejandro', lastName: 'Díaz', email: 'alejo.diaz@ejemplo.com', phone: '3186667788', documentType: 'CE', ...home('Bolívar', 'Cartagena', 'Carrera 3 # 8-129, Bocagrande', 'Bocagrande') },
    items: [{ slug: 'reloj-dorado-luxe', size: 'Única', qty: 1 }],
  },
  {
    number: 'SS-DEMO0002', minutesAgo: 12 * D, status: 'entregado', delivery: 'domicilio', payment: 'contra-entrega',
    customer: { firstName: 'Juan Pablo', lastName: 'Ortiz', email: 'jp.ortiz@ejemplo.com', phone: '3021239876', documentType: 'CC', ...home('Caldas', 'Manizales', 'Calle 65 # 23-18', 'Palermo') },
    items: [{ slug: 'tenis-runner-negro', size: '40', qty: 1 }, { slug: 'camiseta-basica-blanca', size: 'L', qty: 3 }],
  },
  {
    number: 'SS-DEMO0001', minutesAgo: 15 * D, status: 'entregado', delivery: 'domicilio', payment: 'pse',
    customer: { firstName: 'Esteban', lastName: 'Cárdenas', email: 'esteban.c@ejemplo.com', phone: '3145551122', documentType: 'CC', ...home('Tolima', 'Ibagué', 'Carrera 5 # 42-60', 'Cádiz') },
    items: [{ slug: 'chaqueta-denim-clasica', size: 'L', qty: 1 }],
  },
]
