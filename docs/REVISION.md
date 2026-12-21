# Revisión — Fase 2: Catálogo

Rama: `fase/catalogo` (sobre `main` con la fase 1 ya integrada)

## Qué se hizo
- **`/tienda`** (todo el catálogo) y **`/categoria/[slug]`** usan el mismo componente `Catalog`: filtros por categoría, talla, precio, marca, color y "solo ofertas"; orden (novedades, precio ↑, precio ↓) y búsqueda.
- **Filtros en la URL** con formato fijo (`?talla=m,l&marca=tempo&color=negro&precio=100-200&oferta=1&q=reloj&orden=precio-asc`), resueltos en el servidor. Cada cambio usa `router.push(..., { scroll: false })` dentro de `useTransition`; mientras carga, la grilla se atenúa y los controles ya muestran la selección (`useOptimistic`).
- **Opciones de cada filtro** con `getFacets()`: se calculan con los demás filtros activos excepto el propio. Los rangos de precio sin productos no se muestran. Las opciones ya seleccionadas siempre aparecen para poder desmarcarlas.
- **Escritorio**: barra lateral + chips de filtros activos con "Limpiar todo". **Móvil**: botón "Filtros" que abre el `BottomSheet` con "Ver N productos". **Sin resultados**: mensaje, "Limpiar filtros" y 4 novedades sugeridas.
- **Búsqueda** desde la lupa del navbar (ahora visible también en móvil), que lleva a `/tienda?q=...`. "Ofertas" lleva a `/tienda?oferta=1`. Los botones de la portada llevan a `/tienda`. Catálogo de ejemplo ampliado a 32 productos.

## Archivos tocados
- **Nuevos**: `src/app/tienda/page.tsx`, `src/components/Catalog.tsx`, `src/components/FilterPanel.tsx`, `src/components/SearchOverlay.tsx`, `src/lib/catalog-params.ts`, `src/lib/slug.ts`.
- **Modificados**: `src/app/categoria/[slug]/page.tsx`, `src/app/page.tsx`, `src/lib/catalog.ts`, `src/data/products.ts`, `src/data/store.ts` (rangos de precio), `src/components/Navbar.tsx`, `ProductGrid.tsx`, `Hero.tsx`, `GiftBanner.tsx`, `BrandStory.tsx`, `CLAUDE.md`, `README.md`, `docs/DECISIONES.md`.

## Decisiones y dudas abiertas
- Las decisiones del grilling (Q1–Q13 con los ajustes) están en `docs/DECISIONES.md`, sección "Fase 2".
- **Cambio no discutido en el grilling**: con 32 productos, la grilla "Destacados" de la portada muestra como máximo 8 por pestaña (las novedades primero) y agrega el botón "Ver todos los productos" (a `/tienda` o a la categoría de la pestaña).
- **Cambio no discutido en el grilling**: las opciones seleccionadas se siguen mostrando aunque se queden sin productos (ej. `talla=m` + `marca=tempo`); si no, no habría forma de desmarcarlas desde la barra lateral.
- `/tienda` y `/categoria/[slug]` ya no son estáticas: se renderizan en cada visita.
- Ajuste de la revisión: "Tienda" (`/tienda`) es el primer link del navbar y del menú móvil.
- Ajuste de la revisión: búsqueda por palabras (todas deben aparecer) en nombre, marca, descripción, color y categoría, con plurales simples ("relojes" encuentra "Reloj").
- Pendiente: revisar los rangos de precio (`priceRanges` en `src/data/store.ts`) cuando llegue el catálogo real.

## Cómo probarlo
1. `npm run build` (sin errores) y `npm run lint` (sin avisos). Luego `npm run dev`.
2. En escritorio (1440px), abrir `/tienda` y marcar filtros: la URL cambia (ej. `?marca=tempo`), la página no sube al inicio y aparecen chips con ✕.
3. Elegir la talla M: las demás tallas siguen visibles. Ir a `/categoria/relojes`: solo salen los rangos de precio que tienen relojes y no hay filtro de talla.
4. Abrir `/tienda?talla=m&marca=tempo`: sale "Sin resultados" con sugerencias; "Limpiar filtros" vuelve a `/tienda`.
5. Cambiar el orden a "Precio: menor a mayor" y revisar los precios.
6. "Tienda" en el navbar (y en el menú móvil) → `/tienda`. Lupa del navbar → escribir "reloj" → Enter: lleva a `/tienda?q=reloj`. "Ofertas" del navbar → `/tienda?oferta=1`.
7. Buscar "relojes", "zapatos", "camisetas", "lociones" y "reloj negro": todas dan resultados. "xyz" da "Sin resultados".
8. En móvil (390px), abrir `/categoria/zapatos` → "Filtros" → talla 43: el botón dice "Ver 5 productos" y al tocarlo se cierra el panel.
