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
