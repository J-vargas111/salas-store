# Pendientes del cliente

Lista de lo que Salas Store debe entregar o confirmar antes de publicar la tienda.
**Todo lo que aparece hoy en el sitio en estos puntos es de ejemplo.** Al lado de cada punto está
el archivo donde se cambia, para que el reemplazo sea solo de datos.

## 1. Datos de contacto y de la tienda — `src/data/store.ts`
- [ ] Número de WhatsApp (`whatsapp`, formato `57XXXXXXXXXX`) y cómo se muestra (`whatsappLabel`).
- [ ] Usuario y link de Instagram (`instagram`, `instagramUrl`).
- [ ] Ciudad o ciudades donde está la tienda (`city`).
- [ ] Correo de contacto (`email`) y horario de atención (`schedule`).
- [ ] Razón social y NIT (`legalName`, `nit`), que aparecen en términos y privacidad.
- [ ] **Recoger en tienda**: dirección del local (`pickupAddress`) y horario de recogida (`pickupHours`). Hoy son de ejemplo. Si no hay local físico, hay que quitar la opción del checkout, de Envíos y de la FAQ.
- [ ] Si se recoge en tienda y se elige "Contra entrega", ¿el pago se hace en el local? Confirmar y ajustar el texto del medio de pago (`paymentMethods` en `store.ts`).
- [ ] Monto mínimo para envío gratis (`freeShippingFrom`, hoy $200.000).
- [ ] Costo de envío cuando no aplica envío gratis (`shippingCost`, hoy $12.000 de ejemplo). Si la transportadora cobra distinto por ciudad, hay que definir las tarifas.
- [ ] Medios de pago que de verdad se aceptan (`paymentMethods`, hoy: tarjeta, PSE, Nequi y contra entrega).
- [ ] Dominio definitivo de la tienda. Se configura en Vercel con la variable `NEXT_PUBLIC_SITE_URL` (ver `.env.example`).

## 2. Promesas y condiciones (no publicar sin confirmar)
Son textos que comprometen a la tienda frente al cliente final.
- [ ] Tiempos de envío: "2 a 5 días hábiles" — `productInfo.shipping` en `src/data/store.ts`.
- [ ] Política de cambios: "30 días, con etiquetas y sin uso" — `productInfo.shipping` en `src/data/store.ts`.
- [ ] Pago contra entrega "en las principales ciudades" — `announcements`, `benefits` y `productInfo.payment` en `src/data/store.ts`.
- [ ] "Compra 100% segura" y "Tus datos y tu pago siempre protegidos" — `announcements` y `benefits` en `src/data/store.ts`.
- [ ] "Hasta 30% de descuento" y combos de regalo ("Empacamos listo para entregar") — `src/components/GiftBanner.tsx`.
- [ ] "10% en tu primera compra" por suscribirse — `src/components/Newsletter.tsx`.
- [ ] Rangos de precio del filtro del catálogo — `priceRanges` en `src/data/store.ts` (revisar cuando llegue el catálogo real).

## 3. Catálogo — `src/data/products.ts` y `src/data/categories.ts`
- [ ] Lista real de productos: nombre, marca, categoría, precio, precio anterior (si está en oferta), color, descripción.
- [ ] Tallas y stock por talla de cada producto (incluye cuáles son talla única).
- [ ] Fotos de cada producto (varias por producto, fondo uniforme), que reemplazan las ilustraciones SVG. Van en `images` de cada producto.
- [ ] Fotos o confirmación de las categorías (hoy: Ropa, Zapatos, Relojes, Lociones, Accesorios).
- [ ] Guías de tallas con las medidas reales de sus prendas y calzado — `src/data/size-guides.ts`.
- Hoy hay 32 productos inventados; uno ("Buzo Hoodie Negro Logo") está agotado a propósito para mostrar ese estado.

## 4. Marca y textos de la portada
- [ ] Logo en vector (SVG) — `src/components/Logo.tsx`.
- [ ] Historia de la marca — `src/components/BrandStory.tsx` (hoy dice "Texto de ejemplo").
- [ ] Texto del hero: "Nueva temporada · Diciembre", frase principal y cifras ("24/7", "1:1") — `src/components/Hero.tsx`.
- [ ] Textos de beneficios — `benefits` en `src/data/store.ts`.

## 5. Páginas legales y de ayuda — `src/data/content.ts`
Las páginas ya existen con textos de ejemplo. Los valores de envío, pagos y contacto se toman de `store.ts`.
- [ ] Términos y condiciones (`termsPage`): **plantilla basada en la Ley 1480 de 2011; debe revisarla un abogado.**
- [ ] Política de privacidad y tratamiento de datos (`privacyPage`, Ley 1581 de 2012): **debe revisarla un abogado.**
- [ ] Política de envíos (`shippingPage`): cobertura, tiempos por ciudad, hora de corte (hoy 2:00 p. m.) y contra entrega.
- [ ] Cambios y devoluciones (`returnsPage`): plazo de 30 días, productos sin cambio (ropa interior, lociones abiertas) y si el primer cambio es gratis.
- [ ] Preguntas frecuentes (`faq`).
- [ ] Texto de "Nosotros" (usa `BrandStory`) y dirección física, si hay tienda.

## 6. Servicios externos (fases 4 y 7)
- [ ] Pasarela de pago elegida (Wompi, Mercado Pago, ePayco) y su cuenta.
- [ ] Servicio para el newsletter (Mailchimp, Klaviyo, etc.).

## 7. Publicación (no se hizo en modo autónomo: requiere cuentas y decisiones)
- [ ] Deploy de producción en Vercel desde `main`, cuando se apruebe `desarrollo`.
- [ ] Dominio definitivo y su configuración en Vercel (DNS).
- [ ] Variable `NEXT_PUBLIC_INDEXABLE=true` **solo en el entorno de producción** de Vercel, cuando el dominio y los datos sean reales. Mientras no esté en `true` (como ahora en local y en previews), el sitio no se deja indexar: `robots.txt` con `Disallow: /`, `noindex, nofollow` en todas las páginas y sin JSON-LD. Se lee al compilar: después de cambiarla hay que volver a desplegar.
- [ ] Variable de entorno `NEXT_PUBLIC_SITE_URL` en Vercel con el dominio final. Sin ella, se usa el dominio de producción de Vercel y, en local, `https://salasstore.example`. De este valor dependen las URLs canónicas, el sitemap, `robots.txt`, Open Graph y el JSON-LD.
- [ ] Verificar el dominio en Google Search Console y enviar `/sitemap.xml`.
- [ ] Imagen para compartir en redes con el logo y fotos reales (hoy es generada, con tipografía genérica) — `src/app/opengraph-image.tsx`. Ícono de iPhone con el logo — `src/app/apple-icon.tsx`. Favicon — `src/app/icon.svg` (agregar también `src/app/favicon.ico` para lectores RSS y rastreadores antiguos).
- [ ] Revisar la imagen de cada producto en Google (JSON-LD `Product`) cuando haya fotos reales: hoy usa la imagen general.

## 8. Panel de administrador (maqueta en `/admin`)
- [ ] Revisar el flujo del panel con los datos de demo: el acceso es `admin@salasstore.example` / `demo1234`.
- [ ] Confirmar los estados de pedido (`pendiente`, `pagado`, `enviado` / "Listo para recoger", `entregado`, `cancelado`) y si falta alguno.
- [ ] Confirmar el umbral de poco stock por defecto (hoy 3 unidades por talla).
- [ ] Definir quiénes tendrán acceso al panel. El acceso real (Supabase Auth) y que los cambios lleguen a la tienda son de la fase 7: hoy todo se guarda solo en el navegador de quien lo usa.

