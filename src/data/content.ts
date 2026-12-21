// Textos largos de las páginas de ayuda y legales.
// ⚠️ TEXTOS DE EJEMPLO: el cliente debe confirmarlos y un abogado debe revisar los legales
// antes de publicar (ver docs/PENDIENTES-CLIENTE.md).
// Los marcadores entre llaves ({freeShipping}, {email}, …) se llenan con los datos de store.ts
// (ver lib/store-text.ts).

export interface ContentSection {
  heading: string
  paragraphs?: string[]
  list?: string[]
}

export interface ContentPageData {
  title: string
  kicker: string
  /** Descripción para buscadores. */
  description: string
  /** Muestra el aviso de "texto de ejemplo, revisar con abogado". */
  legal?: boolean
  /** Muestra el aviso de "condiciones de ejemplo, pendientes de confirmar" (políticas comerciales). */
  sample?: boolean
  sections: ContentSection[]
}

export const shippingPage: ContentPageData = {
  title: 'Envíos',
  kicker: 'Ayuda',
  description: 'Tiempos, costos y cobertura de los envíos de {storeName} en Colombia.',
  sample: true,
  sections: [
    {
      heading: 'Cobertura',
      paragraphs: ['Enviamos a todo Colombia a través de transportadoras aliadas. Para zonas rurales o de difícil acceso, te confirmamos por WhatsApp la disponibilidad y el tiempo de entrega.'],
    },
    {
      heading: 'Costo',
      list: [
        'Envío gratis en compras desde {freeShipping}.',
        'En compras de menor valor, el envío cuesta {shippingCost}.',
      ],
    },
    {
      heading: 'Tiempos de entrega',
      list: [
        'Ciudades principales: 2 a 3 días hábiles.',
        'Otras ciudades y municipios: 3 a 5 días hábiles.',
        'Los pedidos confirmados después de las 2:00 p. m. o en fin de semana se despachan el siguiente día hábil.',
      ],
    },
    {
      heading: 'Recoger en tienda',
      paragraphs: [
        'Si prefieres, recoge tu pedido gratis en nuestro local: {pickupAddress}. Horario: {pickupHours}.',
        'Elige "Recoger en tienda" al finalizar la compra. Te avisamos por WhatsApp cuando esté listo; trae tu documento y el número de pedido.',
      ],
    },
    {
      heading: 'Seguimiento',
      paragraphs: ['Cuando despachemos tu pedido te enviamos por WhatsApp el número de guía para que lo sigas en la página de la transportadora.'],
    },
    {
      heading: 'Pago contra entrega',
      paragraphs: ['Disponible en las principales ciudades. Pagas en efectivo cuando recibes el pedido. Te confirmamos si aplica para tu dirección al coordinar la entrega.'],
    },
  ],
}

export const returnsPage: ContentPageData = {
  title: 'Cambios y devoluciones',
  kicker: 'Ayuda',
  description: 'Cómo hacer cambios por talla o color y cómo ejercer el derecho de retracto en {storeName}.',
  sample: true,
  sections: [
    {
      heading: 'Cambios por talla o color',
      paragraphs: ['Tienes {returnDays} días calendario desde que recibes el pedido para cambiar un producto por otra talla, color o referencia.'],
      list: [
        'El producto debe estar sin uso, con etiquetas y en su empaque original.',
        'Las lociones solo se cambian si están selladas.',
        'Por higiene, no se aceptan cambios de ropa interior ni medias.',
        'El primer cambio no tiene costo de envío.',
      ],
    },
    {
      heading: 'Cómo solicitar un cambio',
      list: [
        'Escríbenos por WhatsApp ({whatsapp}) con tu número de pedido y lo que quieres cambiar.',
        'Te enviamos las instrucciones y la guía para la transportadora.',
        'Cuando recibamos el producto, despachamos el cambio en 1 a 2 días hábiles.',
      ],
    },
    {
      heading: 'Derecho de retracto',
      paragraphs: [
        'En las compras en línea puedes retractarte dentro de los 5 días hábiles siguientes a la entrega del producto, según el artículo 47 de la Ley 1480 de 2011 (Estatuto del Consumidor).',
        'El producto debe devolverse en el mismo estado en que lo recibiste. Los costos de transporte de la devolución corren por tu cuenta, y te reintegramos el dinero pagado dentro de los 30 días calendario siguientes.',
      ],
    },
    {
      heading: 'Garantía',
      paragraphs: ['Si un producto llega con un defecto de fabricación, escríbenos con fotos. Según el caso, lo reparamos, lo cambiamos o te devolvemos el dinero, como establece la garantía legal de la Ley 1480 de 2011.'],
    },
  ],
}

export const termsPage: ContentPageData = {
  title: 'Términos y condiciones',
  kicker: 'Legal',
  description: 'Términos y condiciones de uso y de compra en {storeName}.',
  legal: true,
  sections: [
    {
      heading: '1. Quiénes somos',
      paragraphs: ['Este sitio es operado por {legalName}, identificada con NIT {nit}, con domicilio en {city}. Puedes contactarnos en {email} o por WhatsApp al {whatsapp}.'],
    },
    {
      heading: '2. Aceptación',
      paragraphs: ['Al navegar el sitio o hacer un pedido aceptas estos términos. Si no estás de acuerdo, no uses el sitio.'],
    },
    {
      heading: '3. Productos y precios',
      list: [
        'Los precios están en pesos colombianos (COP) e incluyen IVA.',
        'Las fotos son de referencia; el color puede variar levemente según la pantalla.',
        'La disponibilidad se confirma al procesar el pedido. Si un producto se agota, te ofrecemos un cambio o la devolución del dinero.',
      ],
    },
    {
      heading: '4. Pedidos y pagos',
      paragraphs: ['Aceptamos {paymentMethods}. El pedido se entiende confirmado cuando recibimos el pago o, en contra entrega, cuando lo confirmamos contigo por WhatsApp.'],
    },
    {
      heading: '5. Envíos, cambios y retracto',
      paragraphs: ['Los envíos, cambios, el derecho de retracto y la garantía se rigen por las páginas de Envíos y de Cambios y devoluciones, y por la Ley 1480 de 2011.'],
    },
    {
      heading: '6. Reversión del pago',
      paragraphs: ['Si pagaste con un medio electrónico y fuiste víctima de fraude, la operación no fue solicitada, el producto no se recibió o no corresponde a lo pedido, puedes solicitar la reversión del pago según el artículo 51 de la Ley 1480 de 2011, dentro de los 5 días hábiles siguientes a la fecha en que te enteraste de la situación.'],
    },
    {
      heading: '7. Propiedad intelectual',
      paragraphs: ['Las marcas, fotos y textos del sitio pertenecen a {legalName} o a sus titulares y no pueden usarse sin autorización.'],
    },
    {
      heading: '8. Ley aplicable',
      paragraphs: ['Estos términos se rigen por las leyes de la República de Colombia.'],
    },
  ],
}

export const privacyPage: ContentPageData = {
  title: 'Política de privacidad',
  kicker: 'Legal',
  description: 'Cómo {storeName} trata tus datos personales (Ley 1581 de 2012).',
  legal: true,
  sections: [
    {
      heading: '1. Responsable del tratamiento',
      paragraphs: ['{legalName}, NIT {nit}, domicilio en {city}. Correo para temas de datos personales: {email}.'],
    },
    {
      heading: '2. Datos que recolectamos',
      list: [
        'Datos de contacto: nombre, correo y celular.',
        'Datos de envío: dirección, ciudad y departamento.',
        'Documento de identidad, cuando el medio de pago o la factura lo requieren.',
        'Historial de pedidos.',
      ],
    },
    {
      heading: '3. Para qué los usamos',
      list: [
        'Procesar y entregar tus pedidos, y atender cambios y garantías.',
        'Comunicarnos contigo por WhatsApp o correo sobre tus pedidos.',
        'Enviarte novedades y promociones, solo si lo autorizas. Puedes cancelar la suscripción cuando quieras.',
        'Cumplir obligaciones legales, contables y tributarias.',
      ],
    },
    {
      heading: '4. Tus derechos',
      paragraphs: ['Según la Ley 1581 de 2012 puedes conocer, actualizar, rectificar y suprimir tus datos, revocar la autorización y presentar quejas ante la Superintendencia de Industria y Comercio. Para ejercerlos, escríbenos a {email}.'],
    },
    {
      heading: '5. Almacenamiento',
      paragraphs: ['El carrito y los favoritos se guardan en tu navegador. Puedes borrarlos limpiando los datos del sitio en tu navegador.'],
    },
    {
      heading: '6. Seguridad',
      paragraphs: ['Usamos medidas técnicas y administrativas razonables para proteger tus datos. No vendemos ni compartimos tus datos con terceros, salvo con las transportadoras y pasarelas de pago necesarias para entregar tu pedido.'],
    },
  ],
}

export interface FaqGroup {
  topic: string
  items: { q: string; a: string; link?: { href: string; label: string } }[]
}

export const faq: FaqGroup[] = [
  {
    topic: 'Pedidos',
    items: [
      { q: '¿Cómo hago un pedido?', a: 'Agrega los productos al carrito y finaliza la compra, o toca "Pedir por WhatsApp" y te atendemos directamente por chat.' },
      { q: '¿Puedo pedir asesoría antes de comprar?', a: 'Sí. Escríbenos por WhatsApp al {whatsapp} y te ayudamos con tallas, combinaciones y regalos.' },
      { q: '¿Cuál es el horario de atención?', a: 'Atendemos {schedule}.' },
    ],
  },
  {
    topic: 'Envíos',
    items: [
      { q: '¿Cuánto cuesta el envío?', a: 'Es gratis en compras desde {freeShipping}. En compras de menor valor cuesta {shippingCost}.' },
      { q: '¿Puedo recoger mi pedido en la tienda?', a: 'Sí, y es gratis. Elige "Recoger en tienda" al finalizar la compra y recógelo en {pickupAddress}, {pickupHours}. Te avisamos por WhatsApp cuando esté listo.' },
      { q: '¿Cuánto se demora mi pedido?', a: 'Llega en {deliveryTime}, según la ciudad. Te enviamos el número de guía por WhatsApp.', link: { href: '/envios', label: 'Ver política de envíos' } },
    ],
  },
  {
    topic: 'Pagos',
    items: [
      { q: '¿Qué medios de pago aceptan?', a: 'Aceptamos {paymentMethods}.' },
      { q: '¿Tienen pago contra entrega?', a: 'Sí, en las principales ciudades. Te confirmamos si aplica para tu dirección.' },
    ],
  },
  {
    topic: 'Cambios y tallas',
    items: [
      { q: '¿Puedo cambiar un producto?', a: 'Sí, tienes {returnDays} días para cambiarlo por otra talla o color, sin uso y con etiquetas.', link: { href: '/cambios-y-devoluciones', label: 'Ver cambios y devoluciones' } },
      { q: '¿Cómo sé cuál es mi talla?', a: 'Revisa la guía de tallas de cada producto o la página Guía de tallas. Si tienes dudas, escríbenos y te asesoramos.', link: { href: '/guia-de-tallas', label: 'Ver guía de tallas' } },
    ],
  },
]
