# CLAUDE.md — Contexto del proyecto Salas Store

Base visual de la tienda en línea de **Salas Store** (moda masculina: ropa, zapatos, relojes, lociones y accesorios).
Es una demo para presentarle al cliente y recoger cambios.

## Stack
- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (tema en `src/app/globals.css`, bloque `@theme`)
- lucide-react (íconos) · Fuentes: Anton (títulos) + Manrope (texto) vía `next/font`
- Lint: oxlint

## Correr el proyecto
```bash
npm install
npm run dev      # desarrollo en http://localhost:3000
npm run build    # producción -> .next/
npm run start    # sirve el build de producción
npm run lint     # oxlint
```

## Estructura
```
src/
  app/
    layout.tsx              # layout raíz: <html>, fuentes, metadata y link de salto
    (tienda)/               # grupo de rutas de la tienda (las URLs no llevan "(tienda)")
      layout.tsx            # marco de la tienda (StoreShell: anuncios, navbar, footer, carrito, WhatsApp)
    admin/                  # panel de administrador de demo (solo interfaz, datos en el navegador)
    globals.css             # colores, fuentes y animaciones (tokens del tema)
    page.tsx                # portada (arma la página por secciones)
    tienda/                 # catálogo completo con filtros, orden y búsqueda
    categoria/[slug]/       # catálogo de una categoría (mismo componente que /tienda)
    producto/[slug]/        # detalle de producto (galería, tallas, guía, WhatsApp, relacionados)
    carrito/                # carrito completo con totales y pedido por WhatsApp
    checkout/               # formulario de compra (solo interfaz)
    pedido-confirmado/      # confirmación con envío del pedido por WhatsApp
    nosotros/ contacto/     # historia de la marca · canales de contacto y formulario a WhatsApp
    envios/ cambios-y-devoluciones/ preguntas-frecuentes/ guia-de-tallas/   # ayuda
    terminos/ privacidad/   # legales (plantillas de ejemplo)
    favoritos/              # productos guardados en el navegador
    cuenta/ cuenta/registro/  # ingresar y registro (solo interfaz)
    not-found.tsx           # página 404
    error.tsx               # página de error inesperado
    sitemap.ts robots.ts manifest.ts   # SEO y PWA básicos
    opengraph-image.tsx apple-icon.tsx # imágenes generadas con next/og
  types.ts                  # tipos con forma de tablas: Category, Product, Variant, ProductImage, CartItem
  data/                     # DATOS DE EJEMPLO (solo se leen desde lib/catalog.ts, salvo store.ts)
    store.ts                # WhatsApp, redes, envío gratis, medios de pago, textos cortos
    categories.ts           # categorías
    products.ts             # catálogo de muestra (32 productos) con variantes por talla y stock
    size-guides.ts          # guías de tallas (medidas de ejemplo)
    colombia.ts             # departamentos y tipos de documento
    orders.ts               # pedidos de ejemplo del panel de administrador
    content.ts              # textos largos de ayuda, legales y preguntas frecuentes
  lib/
    catalog.ts              # capa de datos async: getProducts, getFacets, getProductBySlug, getCategories...
    catalog-params.ts       # filtros <-> URL (?talla=m,l&marca=tempo&orden=precio-asc)
    slug.ts                 # slugify (sin tildes)
    order.ts                # totales, envío y texto del pedido para WhatsApp
    format.ts               # formato de pesos colombianos
    store-text.ts           # llena marcadores ({freeShipping}, {email}…) con datos de store.ts
    favorites.ts            # favoritos en localStorage (useSyncExternalStore)
    seo.ts                  # pageMetadata (canónica + Open Graph) y JSON-LD
    use-modal.ts            # Escape, foco atrapado y retorno de foco en paneles
    order-inbox.ts          # pedidos del checkout que llegan al panel (sin número de documento)
    admin/                  # datos del panel de demo: localStorage (productos, pedidos, umbral),
                            # IndexedDB (fotos), sesión de demo y datos iniciales
  context/CartContext.tsx   # carrito guardado en localStorage (useSyncExternalStore)
  components/               # Navbar, Hero, Categories, ProductGrid, ProductCard,
                            # GiftBanner, Benefits, BrandStory, Newsletter, Footer,
                            # CartDrawer, WhatsAppButton, ProductArt (ilustraciones SVG),
                            # BottomSheet, SizeSheet, Catalog, FilterPanel, SearchOverlay,
                            # ProductGallery, ProductInfo, CartLine, CartView,
                            # OrderTotals, CheckoutForm, OrderConfirmation,
                            # ContentPage, SizeGuideTable, FavoriteButton, FavoritesView,
                            # FormField, ContactForm, AuthForm, JsonLd, Select, StoreShell
    admin/                  # componentes del panel: AdminShell, Dashboard, ProductList, ProductForm,
                            # PhotoManager, Inventory, OrderList, OrderDetail, ConfirmDialog…
docs/
  DECISIONES.md             # decisiones tomadas (una línea por decisión, con fecha)
  ESQUEMA.md                # borrador del esquema de base de datos (Supabase, fase 7)
  REVISION.md               # resumen de la fase actual para revisión
  BITACORA.md               # registro de fases integradas a desarrollo
  PENDIENTES-CLIENTE.md     # lo que el cliente debe entregar o confirmar
```

## Capa de datos
- Las páginas obtienen productos y categorías **solo** con las funciones de `src/lib/catalog.ts`; nunca importan `src/data/products.ts` ni `src/data/categories.ts`.
- Los datos generales de la tienda (contacto, redes, envíos, pagos, textos) se cambian únicamente en `src/data/store.ts`.
- En la fase 7 se cambia la implementación de `catalog.ts` por consultas a Supabase, sin tocar las páginas.

## Paleta
| Token | Color | Uso |
|---|---|---|
| `bone` | #f2ede4 | fondo principal |
| `sand` | #e4dccd | fondos secundarios |
| `ink` | #111111 | texto y bloques oscuros |
| `blood` | #e3311d | acento (ofertas, botones, detalles) |

## Plan de trabajo (7 fases)
Objetivo: maquetado completo de la tienda con datos de ejemplo, sin backend. El cliente navega todo como si la tienda ya estuviera lista; cuando lleguen sus datos reales solo se cambian los archivos de datos.

- [x] **1. Base**: migrar de Vite a Next.js (App Router + TypeScript + Tailwind v4) conservando el diseño actual. Layout global (barra de anuncios, navbar, footer, carrito lateral, botón de WhatsApp). Capa de datos.
- [x] **2. Catálogo**: `/tienda` y `/categoria/[slug]` con filtros (talla, precio, marca, color), orden (precio, novedad) y búsqueda.
- [x] **3. Producto**: `/producto/[slug]` con galería, selector de talla, guía de tallas, productos relacionados y botón "Pedir por WhatsApp".
- [x] **4. Compra**: `/carrito`, `/checkout` (formulario de datos y envío, solo UI), `/pedido-confirmado` y pedido por WhatsApp con el resumen del carrito. Carrito persistente en localStorage.
- [x] **5. Páginas restantes**: nosotros, contacto, envíos, cambios y devoluciones, preguntas frecuentes, términos, privacidad, favoritos, cuenta (login/registro solo UI) y 404.
- [x] **6. Pulido**: animaciones, accesibilidad, revisión en 390px y 1440px, SEO básico (metadata, Open Graph, sitemap) y deploy a Vercel. *(Deploy de producción y dominio pendientes: ver `docs/PENDIENTES-CLIENTE.md`.)*
- [ ] **Panel admin (maqueta)**: `/admin` con login de demo, productos (crear/editar con fotos y tallas), inventario con alertas y pedidos con estados. Solo interfaz; datos en el navegador. Rama `fase/admin`.
- [ ] **7. Supabase** (después de que el cliente apruebe): tablas reales, auth, pedidos y panel para administrar productos.

Pendientes del cliente (en cualquier fase): fotos reales (`images` en `products.ts`), logo (`components/Logo.tsx`), datos reales en `data/store.ts`, textos de beneficios, envíos, medios de pago y cambios.

## Reglas para Claude Code
- Mantener el estilo visual actual: fondo hueso, negro, acento rojo, títulos en Anton en mayúsculas.
- Todo en TypeScript estricto; componentes funcionales; estilos solo con clases de Tailwind y los tokens del tema.
- Textos de la interfaz en español (Colombia). Precios en COP con `formatCOP`.
- Mobile first: probar siempre en 390px y 1440px.

## Forma de trabajo

### Ahorro de tokens
- **Caveman activo**: respuestas en el chat cortas y directas, sin relleno. Primero la respuesta y después, solo si hace falta, el porqué.
- Caveman aplica **solo al chat**. El código, los comentarios, los mensajes de commit, el README y los textos de la interfaz se escriben normal y completos, en español.
- **RTK**: los comandos de shell pasan por RTK (hook global). Para ver el ahorro: `rtk gain`.
- No volver a leer archivos completos si ya están en contexto. Leer solo el rango que se necesita.
- No pegar en el chat logs largos de `npm install` o `npm run build`: resumir el error en 1–3 líneas.

### Antes de construir: grill-me
- Toda funcionalidad nueva o cambio grande (una página nueva, el checkout, un CMS, un router) empieza con `/grill-me`. Se resuelven las dudas antes de escribir código.
- Los cambios chicos (colores, textos, espaciados, bugs puntuales) no necesitan grill-me.
- Lo que se decide en el grilling se anota en `docs/DECISIONES.md`: una línea por decisión, con la fecha.

### Ciclo por fase
1. Rama nueva por fase: `git checkout -b fase/<nombre>`.
2. Implementar solo lo acordado en esa fase. Nada de refactors no pedidos.
3. Al terminar, pasar las verificaciones:
   - `npm run build` sin errores de TypeScript.
   - `npm run lint` limpio.
   - La página se ve bien en 390px y 1440px.
4. Escribir `docs/REVISION.md` (reemplazarlo en cada fase) con:
   - Qué se hizo (máximo 5 viñetas).
   - Archivos tocados.
   - Decisiones tomadas y dudas abiertas.
   - Cómo probarlo (pasos).
5. Commit y **parar**. No arrancar la siguiente fase hasta que Juan Camilo dé el visto bueno; él revisa cada fase con Claude (chat) usando `docs/REVISION.md` y `git diff main`.

## Modo autónomo

Cuando Juan Camilo diga "arranca el modo autónomo", se trabaja sin detenerse entre fases hasta terminar la fase 6.
Este modo reemplaza, solo mientras está activo, la regla de "commit y parar" del ciclo por fase.

### Ramas
- Existe una rama de integración `desarrollo` creada desde `main`. Cada fase sale de `desarrollo` y se integra a `desarrollo`.
- `main` NO se toca en modo autónomo: queda como la última versión aprobada por Juan Camilo.
- Push de cada rama de fase y de `desarrollo` al terminar cada fase (Vercel genera un preview por rama).

### Ciclo de cada fase
1. **Grilling sin preguntar**: en vez de `/grill-me` con Juan Camilo, escribe tú las preguntas y decide con la opción más sensata según CLAUDE.md, las fases anteriores y buenas prácticas de e-commerce en Colombia. Anota cada decisión en `docs/DECISIONES.md` con la marca `[AUTÓNOMA]` para que Juan Camilo pueda revisarlas después.
2. `git checkout desarrollo && git checkout -b fase/<nombre>`.
3. Implementa solo lo de esa fase.
4. Verifica: `npm run build` y `npm run lint` limpios; revisión en 390px y 1440px.
5. **Revisión**: llama al subagente `revisor`. Si el veredicto es CAMBIOS REQUERIDOS, corrige todos los BLOQUEANTES y vuelve a llamarlo. Máximo 3 rondas; si después de 3 rondas sigue habiendo bloqueantes, detente y explica por qué.
6. Escribe `docs/REVISION.md` de la fase e incluye el último reporte del revisor.
7. Commit, push de la rama, merge a `desarrollo`, push de `desarrollo`.
8. Agrega una entrada en `docs/BITACORA.md`: fase, rama, commit, veredicto del revisor, decisiones autónomas tomadas y link del preview si lo conoces.
9. Continúa con la siguiente fase sin esperar.

### Cuándo SÍ detenerse y esperar a Juan Camilo
- Al terminar la fase 6 (fin del modo autónomo).
- Antes de la fase 7 (Supabase): necesita cuentas, claves y decisiones de negocio.
- Si algo requiere credenciales, pagos, cuentas nuevas, cambiar configuración de Vercel o el dominio, o hacer push a `main`.
- Si una decisión es irreversible o cambia algo ya aprobado en fases anteriores (por ejemplo, rediseñar la portada o cambiar el stack).
- Si el revisor sigue reportando bloqueantes después de 3 rondas.
- En esos casos: deja todo en commit, escribe el motivo en `docs/BITACORA.md` y avisa con un resumen corto.

### Fase 6 en modo autónomo
- Hacer todo lo que no requiera cuentas: animaciones, accesibilidad, SEO (metadata, Open Graph, sitemap, robots, JSON-LD), rendimiento.
- El deploy de producción, el dominio y las variables de entorno de Vercel NO se tocan: se dejan documentados en `docs/PENDIENTES-CLIENTE.md` y en el resumen final.

### Resumen final
Al terminar, escribe en `docs/BITACORA.md` un resumen con: fases completadas, todas las decisiones `[AUTÓNOMA]`, pendientes del cliente y lo que falta para producción. Luego detente.
