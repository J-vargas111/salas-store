# Bitácora

Registro de cada fase integrada a `desarrollo`. En modo autónomo se agrega una entrada al terminar cada fase.

## Fase 3 — Producto
- **Rama**: `fase/producto` → `desarrollo` (merge `bc97e1f`)
- **Veredicto del revisor**: APROBADO en la ronda 1, con 0 bloqueantes. Los 7 menores se corrigieron antes del merge.
- **Decisiones**: tomadas con Juan Camilo en el grilling (ninguna `[AUTÓNOMA]`). Ver `docs/DECISIONES.md`, "Fase 3".
- **Nota**: fase hecha antes de activar el modo autónomo. El modo autónomo empieza en la fase 4.

## Fase 4 — Compra (modo autónomo)
- **Rama**: `fase/compra` → `desarrollo` (merge `1ab73cb`)
- **Veredicto del revisor**: ronda 1, CAMBIOS REQUERIDOS (1 bloqueante: faltaba `shippingCost` en `PENDIENTES-CLIENTE.md`). Ronda 2, APROBADO. Los menores de las dos rondas se corrigieron.
- **Decisiones `[AUTÓNOMA]`**: carrito en `localStorage` con `useSyncExternalStore` y tope de stock; `/carrito` con envío gratis o $12.000 fijos; checkout de 3 bloques (contacto con documento, envío con departamentos, pago) con validación en español y aviso de demo; confirmación con número `SS-…` en `sessionStorage` y pedido completo por WhatsApp; `noindex` en las páginas de compra; WhatsApp flotante oculto en esas páginas; teclado numérico solo para CC o NIT.
- **Preview**: Vercel genera uno por rama (`fase/compra`). No tengo acceso al panel para confirmar el link.

## Fase 5 — Páginas restantes (modo autónomo)
- **Rama**: `fase/paginas` → `desarrollo` (merge `7ed2fa1`)
- **Veredicto del revisor**: ronda 1, APROBADO sin bloqueantes. Se corrigieron los 5 menores (aviso de condiciones de ejemplo, marcadores `{returnDays}` y `{deliveryTime}`, singular en el aria-label, links en la FAQ y coherencia de privacidad).
- **Decisiones `[AUTÓNOMA]`**:
  - Rutas en español, con `/guia-de-tallas` agregada.
  - Textos largos en `data/content.ts`, con marcadores que se llenan desde `store.ts`.
  - Términos y privacidad como plantillas con aviso visible.
  - Contacto con formulario que abre WhatsApp.
  - Favoritos en `localStorage` y contador en el navbar.
  - Cuenta solo interfaz, sin simular el inicio de sesión.
  - 404 con buscador GET y categorías.
  - `noindex` en favoritos y cuenta.
- **Preview**: Vercel genera uno por rama (`fase/paginas`). No tengo acceso al panel para confirmar el link.

## Fase 6 — Pulido (modo autónomo)
- **Rama**: `fase/pulido` → `desarrollo` (merge `3ad5e31`).
- **Veredicto del revisor**:
  - Ronda 1: CAMBIOS REQUERIDOS. Un bloqueante: el apple-icon no estaba enlazado. Se corrigió pasando el favicon a `app/icon.svg`.
  - Ronda 2: APROBADO.
  - Menores corregidos: link de salto sin relleno, texto de envíos movido a `store.ts` y `seller` del JSON-LD.
  - Menores aceptados: OG sin hash y falta `/favicon.ico`.
- **Decisiones `[AUTÓNOMA]`**:
  - `metadataBase`, canónicas (sin filtros en catálogo) y Open Graph por página.
  - Imagen OG, apple-icon y manifest generados con código.
  - Sitemap sin páginas privadas. `robots.txt` sin bloqueos, para que Google lea los `noindex`.
  - JSON-LD de tienda, sitio, producto y migas.
  - `useModal` común. Paneles cerrados con `inert`. Link de salto. `jsx-a11y` activo (sin `prefer-tag-over-role`).
  - Animación de aparición solo con CSS.
  - Página de error.
  - Rendimiento medido: no hizo falta optimizar.
- **Preview**: Vercel genera uno por rama (`fase/pulido` y `desarrollo`). No tengo acceso al panel para confirmar los links.

---

# Resumen final del modo autónomo (2026-12-21)

## Fases completadas
| Fase | Rama | Merge en `desarrollo` | Revisor |
|---|---|---|---|
| 3. Producto | `fase/producto` | `bc97e1f` | APROBADO |
| 4. Compra | `fase/compra` | `1ab73cb` | APROBADO en ronda 2 |
| 5. Páginas restantes | `fase/paginas` | `7ed2fa1` | APROBADO en ronda 1 |
| 6. Pulido | `fase/pulido` | `3ad5e31` | APROBADO en ronda 2 |

`main` no se tocó: sigue siendo la última versión aprobada por Juan Camilo. Para revisar todo lo nuevo: `git diff main...desarrollo`.

## Decisiones `[AUTÓNOMA]` (detalle completo en `docs/DECISIONES.md`)
- **Fase 4, compra**:
  - Carrito en `localStorage`, con tope de stock y sincronizado entre pestañas.
  - `/carrito` con envío gratis o $12.000 fijos.
  - Checkout de 3 bloques (contacto con documento, envío con departamentos, pago) con validación en español y aviso de demo.
  - Confirmación con número `SS-…` y pedido completo por WhatsApp.
  - `noindex` en las páginas de compra. WhatsApp flotante oculto en ellas.
  - Teclado numérico solo para CC o NIT.
- **Fase 5, páginas**:
  - Rutas en español, más `/guia-de-tallas`.
  - Textos largos en `data/content.ts`, con marcadores que salen de `store.ts`.
  - Términos y privacidad como plantillas con aviso visible. Envíos y cambios con aviso de "condiciones de ejemplo".
  - Contacto que abre WhatsApp.
  - Favoritos en `localStorage`, con contador en el navbar.
  - Cuenta solo interfaz, sin simular el inicio de sesión.
  - 404 con buscador y categorías.
  - `noindex` en favoritos y cuenta.
- **Fase 6, pulido**:
  - Canónicas y Open Graph por página. Imagen OG, apple-icon y manifest generados.
  - Sitemap y robots. JSON-LD.
  - `useModal` con foco atrapado y Escape. Paneles cerrados con `inert`. Link de salto. `jsx-a11y`.
  - Animación de aparición con CSS. Página de error.

## Pendientes del cliente (detalle en `docs/PENDIENTES-CLIENTE.md`)
- **Datos de la tienda** (`store.ts`): WhatsApp, Instagram, correo, horario, ciudad, razón social y NIT, envío gratis, costo de envío, tiempo de entrega, días de cambio y medios de pago.
- **Catálogo real**: productos, tallas y stock, fotos y guías de tallas con medidas reales.
- **Marca**: logo en SVG, historia de la marca, textos del hero y de beneficios.
- **Promesas comerciales por confirmar**: descuentos, envío gratis, contra entrega, plazos y "compra segura".
- **Textos legales**: términos y privacidad deben pasar por un abogado. Las políticas de envíos y cambios debe confirmarlas el cliente.

## Lo que falta para producción
1. Que Juan Camilo revise `desarrollo` (previews de Vercel por rama) y apruebe el merge a `main`.
2. Deploy de producción en Vercel desde `main`, con el dominio definitivo y su DNS.
3. Variable `NEXT_PUBLIC_SITE_URL` en Vercel. De ella dependen la canónica, el sitemap, Open Graph y el JSON-LD.
4. Verificar el dominio en Google Search Console y enviar el sitemap.
5. Cambiar los datos de ejemplo por los reales (ver los pendientes del cliente).
6. **Fase 7 (Supabase)**, que necesita cuentas, claves y decisiones de negocio:
   - productos, pedidos y auth reales;
   - panel de administración;
   - pasarela de pago (Wompi, Mercado Pago o ePayco);
   - servicio de newsletter.

El modo autónomo termina aquí, como indica CLAUDE.md. No se arranca la fase 7.

---

## Ajustes antes del merge a main (pedidos por Juan Camilo)
- **Rama**: `ajustes/pre-main` → `desarrollo` (merge `e69befd`)
- **Veredicto del revisor**: APROBADO en ronda 1, sin bloqueantes. Los 5 menores se corrigieron o se anotaron para el cliente.
- **Cambios**:
  - `NEXT_PUBLIC_INDEXABLE`: si no vale `"true"`, el sitio no se indexa y no lleva JSON-LD.
  - Confirmación "¡CASI LISTO!", con WhatsApp como acción principal.
  - Recoger en tienda en el checkout, el resumen, la confirmación, WhatsApp, Envíos y la FAQ.
  - Componente `Select` con flecha propia.
  - BottomSheet centrado en escritorio, con scroll interno.
  - Revalidación de precio y stock en el servidor, anotada en ESQUEMA (fase 7).
- **Resultado**: Juan Camilo aprobó y `desarrollo` se integró a `main` (merge `556f03a`).

---

## Fase admin — Maqueta del panel de administrador
- **Rama**: `fase/admin`, que sale de `main` y se integra a `main` y a `desarrollo` con la aprobación de Juan Camilo.
- **Commits**:
  - `2bf6172`: panel.
  - `67933c5`: correcciones del revisor.
  - `9fd89af`: REVISION y fondo del select.
  - `49be752`: confirmación de plantillas y limpieza de fotos.
  - Un último commit con las salvaguardas de la limpieza y los docs.
- **Revisor**:
  - Ronda 1: CAMBIOS REQUERIDOS. La 404 de categoría inexistente salía con la tienda duplicada.
  - Ronda 2: APROBADO.
  - Ronda 3, sobre los ajustes finales: APROBADO.
- **Qué incluye**:
  - Rutas: la tienda pasa al grupo `(tienda)/` con `StoreShell`. Las URLs no cambian y las 404 conservan el marco.
  - `/admin`: login de demo, resumen, productos (búsqueda, crear y editar con fotos en IndexedDB, tallas con stock, activo/inactivo), inventario con alertas y umbral, y pedidos con estados.
  - Los pedidos del checkout llegan al panel sin número de documento.
  - "Restablecer datos de demo".
- **Ajustes antes del merge**:
  - Confirmación al quitar tallas con stock.
  - Limpieza de fotos huérfanas al cargar el panel, con margen de 1 hora y sin borrar nada si los datos no se pueden leer.
- **Decisiones**: grilling Q1–Q13 con Juan Camilo y los ajustes finales, en `DECISIONES.md`. No hubo decisiones autónomas.
- **Pendientes**:
  - Acceso real, datos compartidos con la tienda y fotos en Supabase Storage: fase 7.
  - Confirmar con el cliente los estados de pedido, el umbral y quiénes tendrán acceso (`PENDIENTES-CLIENTE.md`, sección 8).
  - `/categoria/no-existe` sin JavaScript llega vacía, por `dynamicParams = false` (viene de la fase 2).

