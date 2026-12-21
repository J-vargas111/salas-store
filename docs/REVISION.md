# Revisión — Fase 3: Producto

Rama: `fase/producto` (sobre `main` con la fase 2 ya integrada)

## Qué se hizo
- **`/producto/[slug]`** estática para los 32 productos, con ruta de navegación, badge y descuento, corazón de favoritos (solo visual), descripción, SKU y acordeones "Envíos y cambios" y "Medios de pago". Los slugs que no existen dan 404.
- **Galería**: carrusel deslizable con puntos en móvil; imagen grande con miniaturas en escritorio. Sin fotos muestra la ilustración en 3 vistas. Ya está lista para `images[]`.
- **Selector de talla** sin preselección (tallas agotadas tachadas, "¡Últimas N unidades!"), **guía de tallas** en el `BottomSheet` (prendas, cintura o calzado según las tallas) y **barra fija** en móvil. Si se toca "Agregar" sin talla, la página baja al selector y lo resalta.
- **"Pedir por WhatsApp"** con producto, talla (o "por confirmar"), precio y link (dominio de `NEXT_PUBLIC_SITE_URL`). Para productos agotados: "Agotado" y "Avisarme cuando llegue"; la tarjeta del catálogo también muestra "Agotado".
- **Tarjeta**: imagen y nombre enlazan al producto (dos links separados, nada interactivo adentro). **Relacionados**: 4 de la misma categoría, completando con novedades.

## Ajustes después de la revisión
- URL del sitio con fallback a `VERCEL_PROJECT_PRODUCTION_URL`, calculada en `next.config.ts` para que no rompa la hidratación.
- Nuevo `docs/PENDIENTES-CLIENTE.md` con todo lo que el cliente debe entregar o confirmar.
- Padding del body verificado al navegar. Se corrigió que la talla, la foto activa y el corazón se conservaran al pasar de un producto a otro.

## Archivos tocados
- **Nuevos**: `src/app/producto/[slug]/page.tsx`, `src/components/ProductGallery.tsx`, `src/components/ProductInfo.tsx`, `src/data/size-guides.ts`, `.env.example`, `docs/PENDIENTES-CLIENTE.md`.
- **Modificados**: `src/components/ProductCard.tsx`, `BottomSheet.tsx` (centrado y más angosto en escritorio), `WhatsAppButton.tsx` (sube en móvil en la página de producto), `src/lib/catalog.ts` (relacionados completan con novedades), `src/data/store.ts` (`siteUrl`, textos de los acordeones), `src/data/products.ts` (un producto agotado), `next.config.ts` (URL del sitio), `CLAUDE.md`, `README.md`, `docs/DECISIONES.md`.

## Decisiones y dudas abiertas
- Las decisiones del grilling (Q1–Q13 con los ajustes) están en `docs/DECISIONES.md`, sección "Fase 3".
- El espacio para la barra fija de móvil se reserva con padding en `<body>`, solo mientras la página de producto está abierta. Si se pusiera en la página, la barra taparía el final del footer.
- El "Buzo Hoodie Negro Logo" de ejemplo quedó sin stock a propósito, para probar el estado "Agotado".
- En Vercel, sin `NEXT_PUBLIC_SITE_URL`, los links de WhatsApp usan el dominio de producción del proyecto (`*.vercel.app`). Con dominio propio, hay que configurar `NEXT_PUBLIC_SITE_URL`.
- **Duda**: las medidas de la guía de tallas y los textos de "Envíos y cambios" son de ejemplo. ¿El cliente tiene los suyos?

## Cómo probarlo
1. `npm run build` (sin errores) y `npm run lint` (sin avisos). Luego `npm run dev`.
2. En `/tienda`, clic en la imagen o en el nombre de una tarjeta: abre el producto. El corazón y el "+" no navegan.
3. `/producto/chaqueta-bomber-urban` en 1440px: clic en las miniaturas. Tocar "Selecciona una talla": se resalta el selector. Elegir XL: sale "¡Últimas 2 unidades!". "Guía de tallas" abre la tabla de prendas.
4. Revisar el link de "Pedir por WhatsApp" con y sin talla elegida.
5. `/producto/jean-recto-negro` → guía de cintura; `/producto/bota-chelsea-cuero` → guía de calzado; `/producto/reloj-minimal-negro` → sin selector y agrega directo.
6. `/producto/buzo-hoodie-negro-logo` → "Agotado" y "Avisarme cuando llegue". En `/categoria/ropa` su tarjeta también dice "Agotado".
7. En 390px: deslizar la galería (los puntos cambian), tocar "Elegir talla" en la barra fija (baja al selector) y bajar hasta el final: la barra no tapa el footer y el botón de WhatsApp queda encima de la barra.
8. `/producto/no-existe` → 404.
9. Elegir una talla, abrir un producto relacionado: la talla y la foto vuelven al inicio. Ir al inicio: en móvil ya no queda espacio extra al final de la página.

## Reporte del revisor (agente `revisor`, ronda 1)

```
VEREDICTO: APROBADO

BLOQUEANTES: ninguno.

MENORES (todos corregidos después del reporte):
- ProductInfo: <legend> dentro de un <div> (HTML inválido) → el selector ahora es role="group" con aria-labelledby.
- ProductInfo: botón "Guía de tallas" de 20 px de alto en móvil → min-h-11 (44 px).
- ProductInfo: setTimeout del resaltado sin limpiar → se guarda en un ref y se limpia antes de crear otro y al desmontar.
- ProductInfo: SKU no aparecía en talla única → se muestra siempre que haya variante.
- ProductCard: tarjeta agotada mostraba el ícono "+" con "Agotado" → se oculta el ícono.
- ProductGallery: aria-label en <div> sin role → role="region" en el carrusel y role="group" en cada vista.
- ProductInfo: onClose inline en BottomSheet → useCallback.

VERIFICADO:
- build: ok (41 páginas, 32 /producto/[slug] SSG) · lint: ok · decisiones cumplidas: sí
- 404 en slug inexistente; link de WhatsApp con SITE_URL igual en servidor y cliente; cero errores de
  consola/hidratación; 390px sin scroll horizontal, barra fija y WhatsApp sin choque, padding del body
  correcto al navegar; 1440px sin scroll horizontal, galería y BottomSheet centrado.
```
