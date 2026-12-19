# CLAUDE.md — Contexto del proyecto Salas Store

Base visual de la tienda en línea de **Salas Store** (moda masculina: ropa, zapatos, relojes, lociones y accesorios).
Es una demo para presentarle al cliente y recoger cambios.

## Stack
- React 19 + TypeScript + Vite
- Tailwind CSS v4 (tema en `src/index.css`, bloque `@theme`)
- lucide-react (íconos) · Fuentes: Anton (títulos) + Manrope (texto) vía @fontsource

## Correr el proyecto
```bash
npm install
npm run dev      # desarrollo
npm run build    # producción -> dist/
```

## Estructura
```
src/
  App.tsx                 # arma la página por secciones
  index.css               # colores, fuentes y animaciones (tokens del tema)
  types.ts                # tipos Product, Category, CartItem
  data/
    store.ts              # WhatsApp, Instagram, envío gratis (DATOS DE EJEMPLO)
    categories.ts         # categorías
    products.ts           # catálogo de muestra
  context/CartContext.tsx # carrito (estado en memoria)
  lib/format.ts           # formato de pesos colombianos
  components/             # Navbar, Hero, Categories, ProductGrid, ProductCard,
                          # GiftBanner, Benefits, BrandStory, Newsletter, Footer,
                          # CartDrawer, WhatsAppButton, ProductArt (ilustraciones SVG)
```

## Paleta
| Token | Color | Uso |
|---|---|---|
| `bone` | #f2ede4 | fondo principal |
| `sand` | #e4dccd | fondos secundarios |
| `ink` | #111111 | texto y bloques oscuros |
| `blood` | #e3311d | acento (ofertas, botones, detalles) |

## Pendientes para terminar (siguiente fase)
- [ ] Reemplazar las ilustraciones SVG (`ProductArt`) por fotos reales: llenar `image` en `products.ts`.
- [ ] Logo real del cliente (`components/Logo.tsx`).
- [ ] Datos reales: WhatsApp, Instagram, ciudad, monto de envío gratis (`data/store.ts`).
- [ ] Confirmar textos de beneficios, envíos, medios de pago y cambios.
- [ ] Páginas: detalle de producto, catálogo por categoría con filtros (talla, precio, marca), búsqueda.
- [ ] Router (React Router) o migrar a Next.js si se necesita SEO fuerte.
- [ ] Persistir el carrito (localStorage) y checkout con pasarela (Wompi / Mercado Pago / ePayco) o pedido por WhatsApp.
- [ ] Backend / CMS para que el cliente administre productos (Shopify headless, Supabase, Sanity, etc.).
- [ ] Newsletter conectado a un servicio real.
- [ ] SEO: metadatos, Open Graph, sitemap.

## Reglas para Claude Code
- Mantener el estilo visual actual: fondo hueso, negro, acento rojo, títulos en Anton en mayúsculas.
- Todo en TypeScript estricto; componentes funcionales; estilos solo con clases de Tailwind y los tokens del tema.
- Textos de la interfaz en español (Colombia). Precios en COP con `formatCOP`.
- Mobile first: probar siempre en 390px y 1440px.
