# Revisión — Fase 1: Base (Next.js + layout + capa de datos)

Rama: `fase/base-nextjs`

## Qué se hizo
- Se migró el proyecto de Vite a **Next.js 16 (App Router)** con TypeScript y Tailwind v4. El diseño se ve igual que antes.
- **Layout global** en `src/app/layout.tsx`: barra de anuncios, navbar, footer, carrito lateral y botón de WhatsApp en todas las páginas.
- **Capa de datos** en `src/lib/catalog.ts` (`getProducts(filtros)`, `getProductBySlug`, `getCategories`, `getCategoryBySlug`, `getRelatedProducts`). Las páginas no importan los datos directamente.
- **Tipos con forma de tablas** (snake_case, variantes por talla con stock, imágenes como arreglo) y datos de ejemplo adaptados. Todos los datos de la tienda quedan centralizados en `src/data/store.ts`.
- Nueva página básica **`/categoria/[slug]`** (5 categorías, generadas estáticas). Además, el plan de 7 fases está en `CLAUDE.md` y hay borrador del esquema en `docs/ESQUEMA.md`.

## Ajustes después de la revisión
- En móvil, el "+" de la tarjeta abre un selector de talla (bottom sheet) si el producto tiene tallas; con talla única agrega directo.
- La columna "Tienda" del footer sale de `getCategories()`.
- Todos los imports internos usan `@/`. La tarjeta usa `next/image` (ya no hace falta el comentario `eslint-disable`).
- `vercel.json` con `{ "framework": "nextjs" }` para que Vercel no busque la carpeta `dist` de Vite.
- Se corrigió el aviso de hidratación del reloj (`ProductArt`) y de las extensiones del navegador (`<html>`).

## Archivos tocados
- **Nuevos**: `vercel.json`, `src/components/BottomSheet.tsx`, `src/components/SizeSheet.tsx`, `AGENTS.md` (lo genera `next dev`), `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/categoria/[slug]/page.tsx`, `src/lib/catalog.ts`, `next.config.ts`, `postcss.config.mjs`, `docs/ESQUEMA.md`, `docs/DECISIONES.md`, `docs/REVISION.md`.
- **Movido**: `src/index.css` → `src/app/globals.css` (las fuentes ahora vienen de `next/font`).
- **Eliminados**: `index.html`, `vite.config.ts`, `src/main.tsx`, `src/App.tsx`, `tsconfig.app.json`, `tsconfig.node.json`.
- **Modificados**: `package.json`, `package-lock.json`, `tsconfig.json`, `.oxlintrc.json`, `.gitignore`, `CLAUDE.md`, `README.md`, `src/types.ts`, `src/data/*.ts`, `src/lib/format.ts`, `src/context/CartContext.tsx` y los componentes `AnnouncementBar`, `Benefits`, `CartDrawer`, `Categories`, `Footer`, `Hero`, `Logo`, `Navbar`, `Newsletter`, `ProductArt`, `ProductCard`, `ProductGrid`, `WhatsAppButton`.

## Decisiones y dudas abiertas
- Las decisiones del grilling están en `docs/DECISIONES.md`.
- Cambios de comportamiento: las categorías (navbar, menú móvil, portada y footer) ahora llevan a `/categoria/[slug]` en vez de filtrar la portada. Las tallas sin stock salen tachadas y no se pueden elegir. Los productos de talla única no muestran selector.
- Las pestañas "Todo / Ropa / …" de la portada siguen filtrando en la misma página.
- **Duda**: los enlaces del footer de Ayuda y Empresa apuntan a `#` hasta la fase 5. ¿Se dejan así o se ocultan mientras tanto?
- **Duda**: el stock y las descripciones de los productos son inventados. ¿El cliente puede mandar la lista real con tallas y stock?

## Cómo probarlo
1. `npm install`
2. `npm run build` (debe terminar sin errores) y `npm run lint` (sin avisos).
3. `npm run dev` y abrir http://localhost:3000
4. Revisar la portada en 390px y 1440px (DevTools → modo responsive). Debe verse igual que en `main`.
5. Clic en una categoría del navbar, del menú móvil, de la portada o del footer: debe abrir `/categoria/<slug>` con sus productos.
6. Agregar productos al carrito. En escritorio, pasar el mouse por la tarjeta para elegir talla. En móvil (390px), el "+" de un producto con tallas abre el selector; el de uno con talla única (gorra, reloj) agrega directo. Revisar cantidades, eliminar y la barra de envío gratis.
7. Abrir `/categoria/no-existe`: debe mostrar el 404 por defecto de Next (el 404 propio llega en la fase 5).
