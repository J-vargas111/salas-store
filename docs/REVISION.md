# Revisión — Ajustes antes del merge a main

Rama: `ajustes/pre-main` (sale de `desarrollo` y se integra a `desarrollo`). Son los cambios que pidió Juan Camilo; las decisiones están en `docs/DECISIONES.md`, sección "Ajustes antes del merge a main".

## Qué se hizo
- **Indexación**: se agregó `NEXT_PUBLIC_INDEXABLE`. Mientras no valga `"true"`:
  - `robots.txt` responde `Disallow: /` y no lista el sitemap.
  - Todas las páginas llevan `noindex, nofollow`.
  - No se publica JSON-LD.
- **Confirmación del pedido**:
  - Título "¡CASI LISTO!", sin el ✓ de completado.
  - Aviso destacado: "Tu pedido aún no ha llegado a la tienda…".
  - WhatsApp es la acción principal: arriba y a todo el ancho.
- **Recoger en tienda**:
  - Si se elige, el envío queda en $0 y se ocultan los campos de dirección (no se borra lo escrito).
  - Se muestran la dirección y el horario del local, que salen de `store.ts`.
  - Lo reflejan el resumen, la confirmación, el WhatsApp, Envíos y la FAQ.
- **Componente `Select`**: flecha propia a 16 px del borde. Se usa en el orden del catálogo, el tipo de documento y el departamento.
- **BottomSheet en escritorio**: centrado, `max-h-[85vh]` y con scroll interno. El foco del botón cerrar es redondo.
- **ESQUEMA.md**: en la fase 7 el servidor revalida precio y stock al crear el pedido.

## Archivos tocados
- Nuevo: `src/components/Select.tsx`.
- Modificados:
  - Componentes: `CheckoutForm`, `OrderConfirmation`, `OrderTotals`, `Catalog`, `BottomSheet` y `JsonLd`.
  - `src/lib/order.ts`, `seo.ts` y `store-text.ts`.
  - `src/data/store.ts` y `content.ts`.
  - En `src/app/`: `layout.tsx`, `robots.ts`, la página de `pedido-confirmado` y las páginas privadas (`nofollow`).
  - `.env.example`.
- Docs: `ESQUEMA.md`, `DECISIONES.md`, `PENDIENTES-CLIENTE.md`, `CLAUDE.md` y `README.md`.

## Decisiones y dudas abiertas
- La forma de entrega viaja en `OrderTotals.delivery`. Los pedidos guardados antes de este cambio se tratan como envío a domicilio.
- Las páginas privadas pasan a `noindex, nofollow`, para no anular el `nofollow` global.
- `NEXT_PUBLIC_INDEXABLE` se lee al compilar: si se cambia en Vercel, hay que volver a desplegar.
- Dudas para el cliente:
  - La dirección y el horario reales del local. Si no hay local, se quita la opción.
  - Si "Contra entrega" con recogida significa pagar en el local.

## Cómo probarlo
1. Correr `npm run build && npm run start`. `/robots.txt` debe mostrar `Disallow: /` y el código fuente, `noindex, nofollow`.
2. Repetir el build con `NEXT_PUBLIC_INDEXABLE=true`: `robots.txt` abierto con sitemap y JSON-LD en las páginas de producto.
3. Agregar un producto de menos de $200.000 e ir a `/checkout`. Con "Recoger en tienda (gratis)":
   - el envío pasa a $0,
   - la dirección se oculta,
   - aparece el local.
4. Volver a domicilio: lo escrito sigue ahí.
5. Confirmar el pedido. Debe aparecer "¡CASI LISTO!" con el aviso. El WhatsApp debe decir "Entrega: Recoger en tienda (gratis)", con la dirección y el horario.
6. En 1440, abrir la guía de tallas: el panel queda centrado. Con una ventana baja, hace scroll por dentro. Con Tab, el foco de cerrar se ve redondo.

Verificado con Chrome headless en 390px y 1440px: pruebas nuevas de los ajustes y la prueba de compra de la fase 4, todo OK.

## Reporte del revisor
```
VEREDICTO: APROBADO

BLOQUEANTES: Ninguno. Los 6 puntos del pedido se cumplen; verificado ejecutando la app.

MENORES (corregidos después del reporte):
- <div> dentro de <label> en Select → <span class="relative block">.
- Cambiar de domicilio a recoger y volver borraba la dirección → campos ocultos con `hidden`, no desmontados;
  la dirección no se guarda si se recoge.
- WhatsApp con "Envío:" + "Entrega:" y paréntesis anidados, sin horario → "Entrega: Recoger en tienda (gratis)",
  "Recoger en: …" y "Horario: …".
- role="alert" en un aviso fijo → role="status".
- "Contra entrega" al recoger: anotado para el cliente en PENDIENTES.

VERIFICADO: build y lint ok · robots, noindex/nofollow y JSON-LD con y sin NEXT_PUBLIC_INDEXABLE (worktree
aparte) · confirmación · ESQUEMA · Select (appearance none, pl 16, pr 44, flecha a 16 px) · BottomSheet
centrado en 1440x900, 85vh con scroll en 1440x500, foco redondo · recoger en tienda en 390 y 1440 · sin
scroll horizontal.
```
