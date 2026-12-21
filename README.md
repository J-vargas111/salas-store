# Salas Store — Demo de sitio web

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

## Plan de trabajo
Ver el checklist de 7 fases en `CLAUDE.md`.
