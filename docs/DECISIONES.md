# Decisiones

Una línea por decisión, con la fecha.

## Fase 1 — Base (grilling del 2026-12-21)
- 2026-12-21 · Se migra a Next.js en el mismo repo (rama `fase/base-nextjs`), con las rutas en `src/app/`; se eliminan Vite, `index.html`, `main.tsx` y `App.tsx`.
- 2026-12-21 · Se usa la última versión estable de Next.js (16.5.3). TypeScript 7 funcionó con Next sin problemas, así que se mantiene `typescript ~7.0.2`.
- 2026-12-21 · Se mantiene oxlint como `npm run lint` (no ESLint), con los plugins `react`, `typescript`, `oxc` y `nextjs`.
- 2026-12-21 · El plugin `jsx-a11y` de oxlint se activa en la fase 6 (accesibilidad): hoy marca avisos en los fondos clicables del menú y del carrito.
- 2026-12-21 · Las fuentes Anton y Manrope se cargan con `next/font/google` (se quitan los paquetes `@fontsource`).
- 2026-12-21 · Las categorías del navbar, el footer y la portada enlazan a `/categoria/[slug]`; en fase 1 esa página es básica (título + grilla). Las pestañas de la grilla de la portada siguen filtrando en la misma página.
- 2026-12-21 · Los tipos usan snake_case y la forma de las tablas de Supabase: `Category`, `Product` (con `category_id`, `compare_at_price`, `is_active`, `created_at`), `Variant` y `ProductImage`.
- 2026-12-21 · `color` del producto es el nombre del color (para filtros). La ilustración temporal queda aparte en `art: { kind, color, bg }` y se borra cuando lleguen las fotos.
- 2026-12-21 · Precios como enteros en COP. Ids de ejemplo como texto (`p1`, `c1`); slugs sin tildes.
- 2026-12-21 · Los productos sin talla tienen una sola variante con `size: 'Única'`.
- 2026-12-21 · `CartItem` guarda una copia del producto (`variant_id`, `product_id`, `slug`, `name`, `price`, `size`, `image`, `art`, `qty`), lista para localStorage (fase 4) y `order_items` (fase 7).
- 2026-12-21 · Páginas como Server Components que llaman a `src/lib/catalog.ts`; solo lo interactivo es cliente (navbar, carrito, tarjeta, pestañas, newsletter). Rutas dinámicas estáticas con `generateStaticParams`.
- 2026-12-21 · `src/data/store.ts` centraliza contacto, redes, ciudad, envío gratis, medios de pago, mensajes de la barra de anuncios, beneficios y enlaces del footer. Los textos largos del Hero y de BrandStory se quedan en su componente hasta tener los textos del cliente.
- 2026-12-21 · La tarjeta de producto no enlaza a ningún lado hasta la fase 3 (cuando exista `/producto/[slug]`).
- 2026-12-21 · Los enlaces del footer a páginas de la fase 5 apuntan a `#` por ahora.
- 2026-12-21 · Fase 1 incluye: plan de 7 fases en CLAUDE.md, `docs/ESQUEMA.md` y este archivo.

## Fase 1 — Ajustes de la revisión (2026-12-21)
- 2026-12-21 · En móvil, el botón "+" de la tarjeta abre un selector de talla (bottom sheet, `components/SizeSheet.tsx`) si el producto tiene tallas; con talla única agrega directo. En el sheet no hay talla preseleccionada: el botón dice "Selecciona una talla" hasta elegir una.
- 2026-12-21 · La columna "Tienda" del footer se arma con `getCategories()`; `footerColumns` en `store.ts` solo tiene Ayuda y Empresa.
- 2026-12-21 · Todos los imports internos usan el alias `@/` (apunta a `src/`).
- 2026-12-21 · La tarjeta de producto usa `next/image` para las fotos reales. Cuando las fotos vengan de un dominio externo (ej. Supabase Storage), hay que agregarlo en `images.remotePatterns` de `next.config.ts`.
- 2026-12-21 · El bottom sheet es un componente reutilizable (`components/BottomSheet.tsx`); `SizeSheet` lo usa para el selector de talla y la fase 2 lo reutiliza para los filtros en móvil.
- 2026-12-21 · Se agrega `vercel.json` con `{ "framework": "nextjs" }`: el proyecto en Vercel había quedado configurado como Vite y fallaba con "No Output Directory named 'dist' found".

## Fase 2 — Catálogo (grilling del 2026-12-21)
- 2026-12-21 · Filtros, orden y búsqueda viven en la URL y se resuelven en el servidor con `getProducts()`. `/tienda` y `/categoria/[slug]` se renderizan en cada visita (ya no son estáticas).
- 2026-12-21 · Formato de URL fijo: `categoria`, `talla`, `marca`, `color`, `precio`, `oferta`, `q`, `orden`. Valores múltiples separados por coma (`?talla=m,l`). Tallas, marcas y colores van como slug sin tildes. "Novedades" es el orden por defecto y no aparece en la URL.
- 2026-12-21 · Cada cambio de filtro hace `router.push(..., { scroll: false })` dentro de `useTransition`; mientras carga, la grilla se atenúa y los controles ya muestran la selección nueva (`useOptimistic`).
- 2026-12-21 · `/tienda` y `/categoria/[slug]` usan el mismo componente de catálogo. En `/tienda` la categoría es un filtro más; en `/categoria/[slug]` es fija.
- 2026-12-21 · Escritorio: barra lateral de filtros que aplica al instante. Móvil: botón "Filtros" que abre el mismo `BottomSheet` del selector de talla, con botón "Ver N productos". Filtros activos como chips con ✕ y "Limpiar todo".
- 2026-12-21 · Las opciones de cada filtro salen de los productos de la vista (`getFacets()`), calculadas con todos los filtros activos **excepto el propio** (si elijo talla M siguen apareciendo las otras tallas). Sin contadores. Los rangos de precio sin productos no se muestran.
- 2026-12-21 · Dentro de un filtro las opciones suman (talla M o L); entre filtros se cruzan (talla M y marca Tempo). El filtro de talla solo cuenta tallas con stock. "Única" no aparece como opción de talla.
- 2026-12-21 · Precio con rangos fijos definidos en `store.ts` (menos de $100.000, $100.000–$200.000, $200.000–$300.000, más de $300.000), no con slider.
- 2026-12-21 · Orden: Novedades (por defecto), Precio menor a mayor, Precio mayor a menor.
- 2026-12-21 · La lupa del navbar (visible también en móvil) abre un buscador que lleva a `/tienda?q=...`. El catálogo tiene su propio campo de búsqueda. Sin sugerencias en vivo por ahora.
- 2026-12-21 · "Ofertas" del navbar lleva a `/tienda?oferta=1` (filtro "En oferta": productos con `compare_at_price`).
- 2026-12-21 · Botones de la portada: "Ver colección" y "Conoce la colección" van a `/tienda`; "Ver combos" va a `/tienda?oferta=1`.
- 2026-12-21 · El catálogo de ejemplo pasa de 12 a 32 productos con las mismas 10 ilustraciones. Siguen siendo datos de ejemplo.
- 2026-12-21 · Sin paginación en esta fase; en la fase 7 se agrega "Cargar más".
- 2026-12-21 · Sin resultados: mensaje, botón "Limpiar filtros" y 4 novedades sugeridas.

## Fase 2 — Ajustes de la revisión (2026-12-21)
- 2026-12-21 · "Tienda" (`/tienda`) es el primer link del navbar y del menú móvil, antes de las categorías.
- 2026-12-21 · Los rangos de precio (`priceRanges` en `src/data/store.ts`) se quedan como están. **Pendiente**: revisarlos cuando llegue el catálogo real del cliente.
- 2026-12-21 · Búsqueda: la consulta se divide en palabras y un producto coincide si aparecen **todas**. Busca en nombre, marca, descripción, color y nombre de la categoría. Plurales simples normalizados en consulta y texto (quita "es" o "s" final en palabras de más de 3 letras): "relojes", "zapatos", "camisetas", "lociones" y "reloj negro" ya dan resultados.

## Fase 3 — Producto (grilling del 2026-12-21)
- 2026-12-21 · `/producto/[slug]` se genera estática para todos los productos (`generateStaticParams`); los slugs que no existen dan 404.
- 2026-12-21 · En la tarjeta, la imagen y el nombre son dos `<Link>` separados a `/producto/[slug]`. El corazón, el "+" y el panel de tallas quedan fuera del link: nada interactivo dentro de un `<a>`.
- 2026-12-21 · Galería: recibe `images[]`; sin fotos muestra la ilustración en 3 vistas (fondo, zoom y ángulo distintos). Móvil: carrusel con scroll-snap y puntos. Escritorio: imagen grande con miniaturas. Sin zoom al pasar el mouse.
- 2026-12-21 · Distribución: escritorio en dos columnas (galería e info fija al hacer scroll). Móvil: galería arriba, info abajo y barra fija inferior con precio y "Agregar al carrito".
- 2026-12-21 · En la página de producto, el botón flotante de WhatsApp sube en móvil para no chocar con la barra fija, y se agrega padding inferior a `<body>` (solo en esa página y solo en móvil) para que la barra no tape contenido, incluido el footer.
- 2026-12-21 · Selector de talla sin preselección; tallas agotadas tachadas; "¡Últimas N unidades!" con 2 o menos. Talla única sin selector. Sin selector de cantidad.
- 2026-12-21 · Si se toca "Agregar" sin talla elegida (en la barra fija o en el botón principal), la página baja al selector y lo resalta. Nunca un botón que no hace nada.
- 2026-12-21 · Guía de tallas en `src/data/size-guides.ts` con tres tablas (prendas de arriba, cintura y calzado), medidas de ejemplo. Se abre en el `BottomSheet` (centrado y más angosto en escritorio). La tabla se elige según las tallas del producto: letras → prendas; números hasta 36 → cintura; números mayores → calzado.
- 2026-12-21 · "Pedir por WhatsApp" con mensaje prellenado: producto, talla ("por confirmar" si no se eligió), precio y link. El dominio sale de `NEXT_PUBLIC_SITE_URL`, con fallback a un dominio de ejemplo.
- 2026-12-21 · Relacionados: 4 de la misma categoría; si no alcanzan, se completa con novedades de otras categorías. Título "También te puede gustar".
- 2026-12-21 · Bajo los botones: descripción, acordeones "Envíos y cambios" y "Medios de pago" (textos en `store.ts`) y SKU de la talla elegida.
- 2026-12-21 · Ruta de navegación Inicio / Categoría / Producto; corazón de favoritos solo visual (favoritos reales en fase 5); badge, % de descuento y precio anterior.
- 2026-12-21 · Producto agotado (todas las tallas en 0): botón "Agotado" deshabilitado y WhatsApp "Avisarme cuando llegue". En la tarjeta del catálogo también se ve "Agotado" y el "+" queda deshabilitado. Para probarlo, el "Buzo Hoodie Negro Logo" de ejemplo queda sin stock.
- 2026-12-21 · `generateMetadata` por producto (título y descripción). Open Graph con imagen y JSON-LD quedan para la fase 6.

## Fase 3 — Ajustes de la revisión (2026-12-21)
- 2026-12-21 · URL del sitio: `NEXT_PUBLIC_SITE_URL`; si no está, `https://` + `VERCEL_PROJECT_PRODUCTION_URL` (la define Vercel en cada build); si no, el dominio de ejemplo. Se calcula en `next.config.ts` al compilar y se expone como `SITE_URL`, para que servidor y navegador usen el mismo valor (`VERCEL_PROJECT_PRODUCTION_URL` no llega al navegador y rompería la hidratación del link de WhatsApp).
- 2026-12-21 · Lo que el cliente debe entregar o confirmar queda en `docs/PENDIENTES-CLIENTE.md`, con el archivo donde se cambia cada dato.
- 2026-12-21 · Padding del body verificado al navegar del lado del cliente: se mantiene de producto a producto, se quita al salir (inicio, tienda) y vuelve con "atrás".
- 2026-12-21 · `ProductInfo` y `ProductGallery` llevan `key={product.id}`: al pasar de un producto a otro (ej. desde relacionados) se reinician la talla elegida, la foto activa y el corazón. Antes se conservaban del producto anterior.

## Fase 4 — Compra (grilling autónomo del 2026-12-21)
- 2026-12-21 · [AUTÓNOMA] Carrito persistente en `localStorage` (clave `salas-store:carrito:v1`, solo las líneas, no si el panel está abierto). Se lee después de montar (no durante el render) para no romper la hidratación; las páginas que dependen del carrito esperan a que esté cargado antes de mostrar "carrito vacío". Se sincroniza entre pestañas con el evento `storage`. Los datos guardados se validan al leer y se descartan las líneas inválidas.
- 2026-12-21 · [AUTÓNOMA] Cada línea del carrito guarda el stock de la talla al agregarla (`stock` en `CartItem`) y la cantidad no puede superarlo; el botón "+" se deshabilita al llegar al máximo. La validación real de precio y stock se hace en el servidor en la fase 7.
- 2026-12-21 · [AUTÓNOMA] `/carrito`: lista con cantidades, eliminar, subtotal, envío (gratis desde el monto de `store.ts`; si no, costo fijo), total, "Continuar al pago" (→ `/checkout`) y "Pedir por WhatsApp" con el resumen. Carrito vacío: mensaje, "Ir a la tienda" y 4 novedades.
- 2026-12-21 · [AUTÓNOMA] El panel lateral del carrito tiene "Finalizar compra" (→ `/checkout`) y "Ver carrito" (→ `/carrito`); ambos cierran el panel.
- 2026-12-21 · [AUTÓNOMA] Envío: gratis desde `freeShippingFrom`; si no, costo fijo `shippingCost` en `store.ts` ($12.000 de ejemplo, en `docs/PENDIENTES-CLIENTE.md`). Sin tarifas por ciudad hasta tener la transportadora real.
- 2026-12-21 · [AUTÓNOMA] `/checkout` (solo interfaz) con tres bloques: Contacto (nombre, apellidos, correo, celular colombiano de 10 dígitos que empieza por 3, tipo y número de documento), Envío (departamento de una lista de los 32 + Bogotá D.C., ciudad o municipio, dirección, barrio, indicaciones opcionales) y Pago (tarjeta, PSE, Nequi o contra entrega, sin campos de tarjeta). Casilla obligatoria de aceptar términos y tratamiento de datos (enlaza a las páginas de la fase 5).
- 2026-12-21 · [AUTÓNOMA] Validación en el navegador con mensajes en español bajo cada campo al enviar; el foco va al primer campo con error. Los campos usan `autocomplete` para que el celular los llene solo.
- 2026-12-21 · [AUTÓNOMA] Aviso visible en `/checkout`: es una demo y no se cobra nada; el pago en línea se conecta más adelante. No se presenta como compra real.
- 2026-12-21 · [AUTÓNOMA] Resumen del pedido: columna lateral en escritorio; en móvil, bloque plegable arriba ("Ver resumen").
- 2026-12-21 · [AUTÓNOMA] Al confirmar: se genera un número de pedido (`SS-` + base36 de la hora), se guarda el pedido en `sessionStorage`, se vacía el carrito y se va a `/pedido-confirmado`. Esa página muestra número, productos, totales y datos de envío, con el botón "Enviar pedido por WhatsApp" (mensaje con todo el pedido). Si no hay pedido reciente, muestra un mensaje con link a la tienda.
- 2026-12-21 · [AUTÓNOMA] El texto del pedido para WhatsApp se arma en `src/lib/order.ts` (una sola función para `/carrito` y `/pedido-confirmado`).
- 2026-12-21 · [AUTÓNOMA] `/carrito`, `/checkout` y `/pedido-confirmado` llevan `robots: noindex`. El layout global se mantiene igual en el checkout (sin cabecera reducida), para no cambiar algo ya aprobado.
- 2026-12-21 · [AUTÓNOMA] El botón flotante de WhatsApp se oculta en `/carrito`, `/checkout` y `/pedido-confirmado`: esas páginas ya tienen su propio botón de WhatsApp y en móvil el flotante tapaba el resumen y "Confirmar pedido" (hallazgo del revisor).
- 2026-12-21 · [AUTÓNOMA] Los links del checkout a `/terminos` y `/privacidad` dan 404 hasta la fase 5, que crea esas páginas.
- 2026-12-21 · [AUTÓNOMA] En el checkout, el número de documento usa teclado numérico solo con CC o NIT; con CE y pasaporte, teclado de texto.

## Fase 5 — Páginas restantes (grilling autónomo del 2026-12-21)
- 2026-12-21 · [AUTÓNOMA] Rutas en español: `/nosotros`, `/contacto`, `/envios`, `/cambios-y-devoluciones`, `/preguntas-frecuentes`, `/terminos`, `/privacidad`, `/guia-de-tallas`, `/favoritos`, `/cuenta` (ingresar) y `/cuenta/registro`, más la página 404 propia.
- 2026-12-21 · [AUTÓNOMA] Se agrega `/guia-de-tallas` (no estaba en la lista) porque el footer ya tenía ese link; muestra las tres tablas de `size-guides.ts`. La tabla se extrae a un componente compartido con la página de producto.
- 2026-12-21 · [AUTÓNOMA] Los textos cortos de la tienda siguen en `store.ts` (se agregan correo, horario y razón social de ejemplo). Los textos largos de las páginas (ayuda, legales, preguntas frecuentes) van en `src/data/content.ts`, para no convertir `store.ts` en un archivo de cientos de líneas. Usan los mismos marcadores (`{freeShipping}`, `{shippingCost}`, …) que se llenan con los valores de `store.ts`, así un dato se cambia en un solo lugar.
- 2026-12-21 · [AUTÓNOMA] Términos y privacidad son **plantillas de ejemplo** basadas en la Ley 1480 de 2011 (Estatuto del Consumidor: derecho de retracto de 5 días hábiles, reversión del pago, garantía) y la Ley 1581 de 2012 (datos personales). Cada página muestra un aviso visible: deben revisarlas un abogado y el cliente antes de publicar. No se presentan como textos vigentes.
- 2026-12-21 · [AUTÓNOMA] Todas las páginas de contenido usan un mismo componente (`ContentPage`): ruta de navegación, título en Anton, aviso de ejemplo opcional y secciones con subtítulos.
- 2026-12-21 · [AUTÓNOMA] `/nosotros` reutiliza `BrandStory` y `Benefits` de la portada, con un encabezado propio. El link "Sobre nosotros" del footer pasa de `/#nosotros` a `/nosotros`.
- 2026-12-21 · [AUTÓNOMA] `/contacto`: WhatsApp, Instagram, correo, ciudad y horario, más un formulario (nombre y mensaje) que **abre WhatsApp** con el mensaje armado. No hay backend de correo, así que no se finge un envío.
- 2026-12-21 · [AUTÓNOMA] `/preguntas-frecuentes` con acordeones (`<details>`) agrupados por tema: pedidos, envíos, pagos, cambios y tallas.
- 2026-12-21 · [AUTÓNOMA] Favoritos reales: se guardan en `localStorage` (`salas-store:favoritos:v1`, solo ids) con `useSyncExternalStore`, igual que el carrito. El corazón de la tarjeta y de la página de producto ya funciona. `/favoritos` recibe el catálogo desde el servidor (vía `catalog.ts`) y filtra en el navegador; en la fase 7 se consultará por ids.
- 2026-12-21 · [AUTÓNOMA] Navbar: corazón con contador que lleva a `/favoritos` (desde 640px) y el ícono de usuario lleva a `/cuenta`. El menú móvil agrega "Favoritos" y "Mi cuenta" debajo de las categorías.
- 2026-12-21 · [AUTÓNOMA] `/cuenta` (ingresar) y `/cuenta/registro` son solo interfaz: validan los campos y, al enviar, muestran un aviso de que las cuentas se activan en la fase 7. No simulan un inicio de sesión exitoso. Sin link de "olvidé mi contraseña" hasta tener auth real.
- 2026-12-21 · [AUTÓNOMA] 404 (`app/not-found.tsx`): título grande, buscador que lleva a `/tienda?q=…`, links a la tienda y a las categorías. También la usan los productos y categorías que no existen.
- 2026-12-21 · [AUTÓNOMA] `/favoritos`, `/cuenta` y `/cuenta/registro` llevan `robots: noindex`.

## Fase 6 — Pulido (grilling autónomo del 2026-12-21)
- 2026-12-21 · [AUTÓNOMA] SEO base en el layout: `metadataBase` = `store.siteUrl`; Open Graph por defecto (`siteName`, `locale: es_CO`, `type: website`) y tarjeta `summary_large_image` para X/Twitter. Cada página define su `title` y `description`, como hasta ahora.
- 2026-12-21 · [AUTÓNOMA] URL canónica en cada página indexable. `/tienda` y `/categoria/[slug]` apuntan a la ruta sin filtros, para que las combinaciones de filtros no se indexen como páginas duplicadas.
- 2026-12-21 · [AUTÓNOMA] La imagen Open Graph se genera con `next/og` (`app/opengraph-image.tsx`, 1200×630): fondo negro, nombre en grande y acento rojo. Usa la fuente por defecto de `next/og` porque Anton solo está en woff2 y descargarla en el build depende de la red. Se cambia por una con el logo y fotos reales cuando el cliente los entregue. Los productos usan esta misma imagen hasta tener fotos.
- 2026-12-21 · [AUTÓNOMA] `app/apple-icon.tsx` (180×180) y `app/manifest.ts` (nombre, colores del tema) generados en código. No se agregan imágenes binarias al repo.
- 2026-12-21 · [AUTÓNOMA] `sitemap.ts`: portada, tienda, categorías, productos y páginas de ayuda, empresa y legales. Quedan fuera carrito, checkout, confirmación, favoritos y cuenta.
- 2026-12-21 · [AUTÓNOMA] `robots.ts`: permite todo y enlaza el sitemap. Las páginas privadas **no** se bloquean en robots, porque eso impediría que Google lea su `noindex`. Ya llevan `noindex` desde las fases 4 y 5.
- 2026-12-21 · [AUTÓNOMA] JSON-LD: `ClothingStore` (organización) y `WebSite` con `SearchAction` hacia `/tienda?q=` en la portada; `Product` con `Offer` (COP, disponibilidad según stock, marca, SKU) y `BreadcrumbList` en producto; `BreadcrumbList` en categoría. Se arma en `src/lib/seo.ts`.
- 2026-12-21 · [AUTÓNOMA] Accesibilidad: se activa el plugin `jsx-a11y` de oxlint y se corrigen sus avisos. Se agrega el link "Saltar al contenido". El menú móvil y el carrito lateral usan `inert` mientras están cerrados (antes tenían `aria-hidden` con links enfocables adentro), `role="dialog"` con `aria-modal`, cierre con Escape y foco que vuelve al botón que los abrió.
- 2026-12-21 · [AUTÓNOMA] Se apaga la regla `jsx-a11y/prefer-tag-over-role` de oxlint: pide cambiar `role="status"` por `<output>` y `role="dialog"` por `<dialog>`, lo que cambiaría la semántica (un mensaje de "Cargando…" no es el resultado de un cálculo) o el comportamiento de los paneles. Las demás reglas de accesibilidad quedan activas. Al checkbox de "Solo ofertas" se le quita `role="switch"`.
- 2026-12-21 · [AUTÓNOMA] Animaciones: aparición suave al hacer scroll en títulos de sección y tarjetas, solo con CSS (`animation-timeline: view()` dentro de `@supports`). Sin JavaScript extra; los navegadores que no lo soportan muestran todo sin animar. Se respeta `prefers-reduced-motion`, que ya apaga todas las animaciones.
- 2026-12-21 · [AUTÓNOMA] Página de error propia (`app/error.tsx`) con botón para reintentar y link a la tienda, en el mismo estilo de la 404.
- 2026-12-21 · [AUTÓNOMA] Rendimiento: medir LCP, CLS y JS enviado en 390px con CPU limitada y corregir solo lo que salga mal. No se agregan librerías.
- 2026-12-21 · [AUTÓNOMA] Fuera de la fase, por regla del modo autónomo: deploy de producción, dominio, variables de entorno de Vercel y Google Search Console. Quedan documentados en `PENDIENTES-CLIENTE.md`.

## Ajustes antes del merge a main (pedidos por Juan Camilo, 2026-12-21)
- 2026-12-21 · Indexación controlada con `NEXT_PUBLIC_INDEXABLE`. Si no vale `"true"`: `robots.txt` con `Disallow: /` y sin sitemap, metadata global `robots: { index: false, follow: false }` y sin JSON-LD. Las páginas privadas pasan a `noindex, nofollow`. Se activa solo en producción con datos reales (ver PENDIENTES §7). Se lee al compilar.
- 2026-12-21 · Confirmación del pedido: título "¡CASI LISTO!", sin ✓ de completado y con aviso destacado "Tu pedido aún no ha llegado a la tienda. Envíalo por WhatsApp para confirmarlo.". El botón de WhatsApp es la acción principal (ancho completo, arriba) y "Seguir comprando" queda secundario al final. El título de la pestaña pasa a "Envía tu pedido".
- 2026-12-21 · ESQUEMA.md: en la fase 7 el servidor revalida precio y stock al crear el pedido (solo recibe `variant_id` y `qty`), descuenta el stock en una transacción y rechaza el pedido si algo cambió.
- 2026-12-21 · Componente `Select` reutilizable: `appearance-none`, flecha `ChevronDown` propia a la misma distancia del borde (`right-4`) que el texto (`pl-4`), con `pr-11` para el texto. Se usa en el orden del catálogo, el tipo de documento y el departamento.
- 2026-12-21 · BottomSheet en escritorio: centrado vertical y horizontal, `max-h-[85vh]`, encabezado y pie fijos con scroll interno (`min-h-0` en el cuerpo para que nada se corte). El botón cerrar tiene foco visible redondo (`rounded-full` y `ring`).
- 2026-12-21 · Recoger en tienda: en el checkout, "Envío a domicilio" / "Recoger en tienda (gratis)". Si se elige recoger, se ocultan los campos de dirección (no se validan), el envío queda en $0 y se muestran la dirección y el horario del local (`pickupAddress`, `pickupHours` en `store.ts`, de ejemplo). El resumen, la confirmación y el mensaje de WhatsApp dicen "Recoger en tienda". La forma de entrega viaja en `OrderTotals.delivery`; los pedidos guardados sin ese campo se tratan como domicilio. También aparece en Envíos y en la FAQ.


## Fase admin — Panel de administrador (grilling con Juan Camilo, 2026-12-21)
- 2026-12-21 · Maqueta del panel en `/admin`, solo interfaz y sin backend. Los cambios viven en el navegador.
- 2026-12-21 · Q1: admin aislado. Lo que se edita se ve solo dentro de `/admin`; la tienda sigue leyendo `catalog.ts`. En la fase 7 el panel escribirá en Supabase y la tienda lo mostrará.
- 2026-12-21 · Q2: grupos de rutas. Las páginas de la tienda pasan a `src/app/(tienda)/` con su layout (anuncios, navbar, footer, carrito, WhatsApp); el layout raíz queda con `<html>`, fuentes, metadata y link de salto; `src/app/admin/` tiene layout propio. Las URLs no cambian. La 404 de la raíz (URLs que no existen) y la página de error de la tienda siguen mostrando navbar y footer: el marco de la tienda se extrae a un componente (`StoreShell`) que usan `(tienda)/layout.tsx` y `app/not-found.tsx`, y `error.tsx` vive dentro de `(tienda)/`. El admin tiene su propia 404 y su propio error.
- 2026-12-21 · Q3: login de demo con credenciales fijas visibles en la pantalla (`admin@salasstore.example` / `demo1234`). La sesión vive en `sessionStorage`; sin sesión, `/admin/*` lleva a `/admin/login`. Hay "Cerrar sesión". El aviso del panel dice que no es seguridad real (llega con Supabase Auth en la fase 7) y que los cambios solo se guardan en este navegador.
- 2026-12-21 · Q4: `/admin` con `noindex, nofollow`, fuera del sitemap y sin links desde la tienda. No se bloquea en `robots.txt`.
- 2026-12-21 · Q5: los productos arrancan con los 32 del catálogo (vía `catalog.ts`) y los cambios se guardan encima en `localStorage`. Hay 12 pedidos de ejemplo en `src/data/orders.ts`. Cada pedido confirmado en el checkout de la tienda también se guarda en `localStorage` y aparece en el admin como "pendiente", **sin el número de documento**. "Restablecer datos de demo" borra los productos editados, las fotos y los pedidos guardados (incluidos los del checkout) y los estados cambiados.
- 2026-12-21 · Q6: los 5 estados de ESQUEMA.md: `pendiente`, `pagado`, `enviado`, `entregado`, `cancelado`. En los pedidos con recogida en tienda, `enviado` se muestra como "Listo para recoger". El estado se cambia desde la lista y desde el detalle; la lista se filtra por estado.
- 2026-12-21 · Q7: secciones `/admin` (resumen: ventas del mes, pedidos pendientes, poco stock), `/admin/productos`, `/admin/productos/nuevo`, `/admin/productos/[id]`, `/admin/inventario`, `/admin/pedidos`, `/admin/pedidos/[numero]` y `/admin/login`.
- 2026-12-21 · Q8: umbral global de poco stock en 3 unidades por talla, editable en inventario y guardado en `localStorage`. Niveles: Agotado (0, rojo), Poco stock (1 al umbral, ámbar), OK.
- 2026-12-21 · Q9: las fotos se guardan en **IndexedDB** (no en `localStorage`, que queda solo para datos). Se reducen en el navegador a 800 px en el lado mayor, en WebP (JPEG si el navegador no codifica WebP). Máximo 5 por producto, se reordenan (la primera es la principal) y se borran. Sin fotos se muestra la ilustración SVG. Si se llena el espacio (de `localStorage` o de IndexedDB), se muestra un aviso claro.
- 2026-12-21 · Q10: diseño sobrio con los mismos tokens: barra lateral negra en escritorio, barra superior con menú en móvil, tarjetas blancas, tablas en Manrope y Anton solo en el título de cada página (tamaño mediano). Rojo solo para alertas y acciones de peligro. En 390 px las tablas pasan a tarjetas.
- 2026-12-21 · Q11: en inventario se edita el stock por talla directo en la tabla (− / + / campo numérico), con filtro "Solo alertas" y búsqueda.
- 2026-12-21 · Q12: el formulario de producto tiene fotos, nombre, marca, categoría, precio, precio anterior, color, descripción, etiqueta (Nuevo, Top, Oferta), tallas con stock y activo o inactivo. El precio anterior debe ser mayor que el precio. Las tallas salen de plantillas (S–XL, 28–36, 38–44, Única) y se pueden quitar o agregar. El SKU se genera por talla. **El slug se genera solo al crear**; si luego se edita el nombre, el slug no cambia. Si el slug ya existe se agrega un sufijo `-2`, `-3`… Borrar pide confirmación y sugiere marcar el producto como inactivo.
- 2026-12-21 · Q13: ciclo normal. Implementar, verificar en 390 y 1440, revisor, REVISION.md, commit y push de `fase/admin`, y parar para la revisión de Juan Camilo. Sin merge a `main` ni a `desarrollo` hasta que lo apruebe.

## Fase admin — Ajustes antes del merge (pedidos por Juan Camilo, 2026-12-21)
- 2026-12-21 · Plantillas de tallas: si la plantilla va a quitar tallas con stock > 0, se pide confirmación nombrándolas; si no hay stock en juego, se aplica directo.
- 2026-12-21 · Fotos huérfanas: al cargar el panel se borran de IndexedDB las fotos que no usa ningún producto guardado.
- 2026-12-21 · Salvaguardas de la limpieza (sugeridas por el revisor):
  - Si los productos guardados no se pueden leer, no se borra ninguna foto.
  - Las fotos de menos de 1 hora se conservan, porque pueden estar en un formulario sin guardar de otra pestaña. Se borran en una carga posterior.

