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
