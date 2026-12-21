// Datos generales de la tienda: contacto, redes, envíos, pagos y textos cortos.
// Es el único lugar donde se cambian estos datos.
// TODO: confirmar todos estos datos con el cliente (hoy son de ejemplo).

export const store = {
  name: 'Salas Store',
  description: 'Moda masculina: ropa, zapatos, relojes, lociones y accesorios.',
  slogan: 'Moda masculina: ropa, zapatos, relojes, lociones y accesorios. Estilo completo en un solo lugar.',

  // Contacto
  whatsapp: '573000000000', // número de ejemplo, formato internacional sin "+"
  whatsappLabel: '+57 300 000 0000',
  whatsappGreeting: 'Hola Salas Store, quiero más información',
  instagram: '@salasstore',
  instagramUrl: 'https://instagram.com/salasstore',
  email: 'hola@salasstore.example',
  city: 'Colombia',
  /** Frase corta de cobertura de envíos (descripciones de categorías para buscadores). */
  shippingCoverage: 'Envíos a todo Colombia.',
  /** Local para "Recoger en tienda". ⚠️ DIRECCIÓN Y HORARIO DE EJEMPLO: confirmar con el cliente. */
  pickupAddress: 'Calle 10 # 20-30, local 101 (dirección de ejemplo)',
  pickupHours: 'Lunes a sábado, 10:00 a. m. a 7:00 p. m.',
  schedule: 'Lunes a sábado, 9:00 a. m. a 7:00 p. m.',
  /** Datos legales para términos y privacidad. Razón social y NIT de ejemplo. */
  legalName: 'Salas Store S.A.S.',
  nit: '900.000.000-0',

  /**
   * Dominio público del sitio, para links absolutos (ej. el link del producto en WhatsApp).
   * Lo calcula next.config.ts: NEXT_PUBLIC_SITE_URL, si no VERCEL_PROJECT_PRODUCTION_URL,
   * si no un dominio de ejemplo (ver .env.example).
   */
  siteUrl: process.env.SITE_URL ?? 'https://salasstore.example',

  // Envíos y pagos
  freeShippingFrom: 200000,
  /** Tiempo de entrega que se promete en los textos. Confirmar con el cliente. */
  deliveryTime: '2 a 5 días hábiles',
  /** Días para cambios por talla o color. Confirmar con el cliente. */
  returnDays: 30,
  /** Costo fijo de envío cuando la compra no llega a `freeShippingFrom`. */
  shippingCost: 12000,
  /** Medios de pago. `id` se guarda en el pedido; `label` se muestra. */
  paymentMethods: [
    { id: 'tarjeta', label: 'Tarjeta débito y crédito' },
    { id: 'pse', label: 'PSE' },
    { id: 'nequi', label: 'Nequi' },
    { id: 'contra-entrega', label: 'Contra entrega' },
  ],
}

/**
 * Rangos de precio del filtro del catálogo (en COP). `id` es el valor que va en la URL (`?precio=100-200`).
 * `min` incluido, `max` excluido.
 */
export const priceRanges: { id: string; label: string; min?: number; max?: number }[] = [
  { id: 'hasta-100', label: 'Menos de $100.000', max: 100000 },
  { id: '100-200', label: '$100.000 – $200.000', min: 100000, max: 200000 },
  { id: '200-300', label: '$200.000 – $300.000', min: 200000, max: 300000 },
  { id: 'desde-300', label: 'Más de $300.000', min: 300000 },
]

/** Textos de los acordeones de la página de producto. TODO: confirmar con el cliente. */
export const productInfo = {
  shipping: [
    'Envíos a todo Colombia en {deliveryTime}.',
    'Envío gratis en compras desde {freeShipping}.',
    'Tienes {returnDays} días para cambios por talla o color, con etiquetas y sin uso.',
  ],
  payment: 'Paga con {paymentMethods}. Pago contra entrega disponible en las principales ciudades.',
}

/** Mensajes de la barra de anuncios superior. El primero se ve también en móvil. */
export const announcements: string[] = [
  'Envío gratis en compras desde {freeShipping}',
  'Pago contra entrega en las principales ciudades',
  'Cambios fáciles · Compra 100% segura',
]

/** Beneficios de la portada. El ícono se elige por clave en el componente. */
export const benefits = [
  { icon: 'truck', title: 'Envíos a todo el país', text: 'Despachamos a cualquier ciudad de Colombia.' },
  { icon: 'card', title: 'Paga como quieras', text: 'Tarjeta, PSE, Nequi o contra entrega.' },
  { icon: 'refresh', title: 'Cambios fáciles', text: '¿No te quedó? Lo cambiamos sin complicaciones.' },
  { icon: 'shield', title: 'Compra segura', text: 'Tus datos y tu pago siempre protegidos.' },
] as const

export type BenefitIcon = (typeof benefits)[number]['icon']

/**
 * Columnas de enlaces del footer. La columna "Tienda" se arma con las categorías del catálogo.
 */
export const footerColumns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: 'Ayuda',
    links: [
      { label: 'Envíos', href: '/envios' },
      { label: 'Cambios y devoluciones', href: '/cambios-y-devoluciones' },
      { label: 'Guía de tallas', href: '/guia-de-tallas' },
      { label: 'Preguntas frecuentes', href: '/preguntas-frecuentes' },
      { label: 'Contacto', href: '/contacto' },
    ],
  },
  {
    title: 'Empresa',
    links: [
      { label: 'Sobre nosotros', href: '/nosotros' },
      { label: 'Términos y condiciones', href: '/terminos' },
      { label: 'Política de privacidad', href: '/privacidad' },
    ],
  },
]

/** Arma el enlace de WhatsApp con un mensaje prellenado. */
export const whatsappLink = (text: string = store.whatsappGreeting) =>
  `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(text)}`
