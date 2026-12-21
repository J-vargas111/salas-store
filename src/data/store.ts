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
  city: 'Colombia',

  // Envíos y pagos
  freeShippingFrom: 200000,
  paymentMethods: ['Tarjeta débito y crédito', 'PSE', 'Nequi', 'Contra entrega'],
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
 * Columnas de enlaces del footer.
 * Las páginas de ayuda y empresa se construyen en la fase 5; mientras tanto apuntan a '#'.
 */
export const footerColumns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: 'Tienda',
    links: [
      { label: 'Ropa', href: '/categoria/ropa' },
      { label: 'Zapatos', href: '/categoria/zapatos' },
      { label: 'Relojes', href: '/categoria/relojes' },
      { label: 'Lociones', href: '/categoria/lociones' },
      { label: 'Accesorios', href: '/categoria/accesorios' },
    ],
  },
  {
    title: 'Ayuda',
    links: [
      { label: 'Envíos', href: '#' },
      { label: 'Cambios y devoluciones', href: '#' },
      { label: 'Guía de tallas', href: '#' },
      { label: 'Preguntas frecuentes', href: '#' },
    ],
  },
  {
    title: 'Empresa',
    links: [
      { label: 'Sobre nosotros', href: '/#nosotros' },
      { label: 'Términos y condiciones', href: '#' },
      { label: 'Política de privacidad', href: '#' },
    ],
  },
]

/** Arma el enlace de WhatsApp con un mensaje prellenado. */
export const whatsappLink = (text: string = store.whatsappGreeting) =>
  `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(text)}`
