# Revisión — Fase 6: Pulido

Rama: `fase/pulido` (sale de `desarrollo`). Modo autónomo: las decisiones están marcadas `[AUTÓNOMA]` en `docs/DECISIONES.md`, sección "Fase 6".

## Qué se hizo
- **SEO**:
  - Cada página indexable tiene URL canónica y Open Graph propio (`pageMetadata` en `src/lib/seo.ts`). En `/tienda` y en las categorías, la canónica apunta a la ruta sin filtros.
  - Se generan con código la imagen para redes (1200×630), el ícono de iPhone y el `manifest`.
  - Se agregan `sitemap.xml` (47 URLs) y `robots.txt`.
- **JSON-LD**:
  - Portada: `ClothingStore` y `WebSite` con búsqueda.
  - Producto: `Product` con `Offer` en COP y disponibilidad según stock, más `BreadcrumbList`.
  - Categoría: `BreadcrumbList`.
- **Accesibilidad**:
  - Un hook común, `useModal`, controla carrito, menú, buscador y bottom sheet: cierre con Escape, foco atrapado y foco devuelto al botón que abrió el panel.
  - Los paneles cerrados quedan `inert`.
  - Se agregan el link "Saltar al contenido" y `aria-expanded` en el menú.
  - Se activa el plugin `jsx-a11y` en oxlint.
- **Animaciones**: aparición al hacer scroll en títulos, tarjetas y categorías, solo con CSS. Respeta `prefers-reduced-motion`.
- **Errores y rendimiento**: página de error propia. Medición en 390px con CPU 4x más lenta: LCP ~0,5 s, CLS 0 y ~170 KB de JS comprimido. No hubo que optimizar nada.

## Archivos tocados
- **Nuevos**:
  - `src/lib/seo.ts`, `src/lib/use-modal.ts` y `src/components/JsonLd.tsx`.
  - En `src/app/`: `sitemap.ts`, `robots.ts`, `manifest.ts`, `opengraph-image.tsx`, `apple-icon.tsx` y `error.tsx`.
  - `src/app/icon.svg`, que antes era `public/favicon.svg`.
- **Modificados**:
  - `layout.tsx` (`metadataBase`, Open Graph base y link de salto) y `page.tsx`.
  - Las páginas de tienda, categoría, producto, ayuda y legales (`pageMetadata`).
  - Los componentes `CartDrawer`, `Navbar`, `SearchOverlay`, `BottomSheet`, `FilterPanel`, `ProductCard`, `SectionTitle` y `Categories`.
  - `globals.css` (utilidad `reveal`), `.oxlintrc.json` y `store.ts` (`shippingCoverage`).
  - Los docs.

## Decisiones y dudas abiertas
- Las decisiones están en `docs/DECISIONES.md`, sección "Fase 6".
- Se apagó la regla `prefer-tag-over-role` de oxlint; el motivo está anotado.
- No se tocaron el deploy de producción, el dominio, las variables de Vercel ni Search Console. Quedan en `PENDIENTES-CLIENTE.md`, §7.
- Se aceptan dos menores: la imagen OG de las páginas con Open Graph propio no lleva el hash de versión, y no existe `/favicon.ico`. Este último se agrega cuando llegue el logo.

## Cómo probarlo
1. Correr `npm run build && npm run start`.
2. Abrir `/sitemap.xml`, `/robots.txt`, `/opengraph-image` y `/manifest.webmanifest`.
3. Ver el código fuente de un producto: tiene `canonical`, `og:*` y un `<script type="application/ld+json">` con `Product`. Se puede validar en https://search.google.com/test/rich-results cuando haya URL pública.
4. Teclado en la portada:
   - El primer Tab muestra "Saltar al contenido".
   - Al abrir el carrito con Enter, el foco queda dentro; Tab no sale del panel y Escape lo cierra y devuelve el foco.
   - Repetir con el menú en 390px y con el buscador.
5. Hacer scroll en `/tienda`: las tarjetas aparecen suavemente. Con "reducir movimiento" del sistema activado no hay animación.

## Reporte del revisor (ronda 2)
```
VEREDICTO: APROBADO

BLOQUEANTES: Ninguno.
(Ronda 1: CAMBIOS REQUERIDOS por 1 bloqueante, apple-icon sin enlazar. Se corrigió moviendo el favicon a
app/icon.svg; Next enlaza ahora icon, apple-touch-icon y manifest en todas las páginas.)

MENORES:
- /favicon.ico responde 404 (solo afecta a lectores RSS y rastreadores viejos). Anotado en PENDIENTES §7.
- og:image sin hash en las páginas con openGraph propio. Aceptado en la ronda 1.

VERIFICADO: build ok (61 páginas) · lint ok · decisiones cumplidas · apple-touch-icon, icon y manifest en 9
rutas · recursos 200 · link de salto de 48 px con foco en #contenido · shippingCoverage desde store.ts ·
seller en línea en el JSON-LD · sin regresiones.
```
