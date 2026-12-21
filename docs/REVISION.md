# Revisión — Fase 4: Compra (modo autónomo)

Rama: `fase/compra` (sale de `desarrollo`)

## Qué se hizo
- **Carrito persistente** en `localStorage`, leído con `useSyncExternalStore` (sin romper la hidratación). Se sincroniza entre pestañas, descarta datos dañados y limita la cantidad al stock de la talla.
- **`/carrito`**: cantidades, eliminar, subtotal, envío (gratis desde $200.000; si no, $12.000 de ejemplo), total, "Continuar al pago" y "Pedir por WhatsApp" con el resumen. Carrito vacío con sugerencias.
- **`/checkout`** (solo interfaz): contacto, documento, envío con los departamentos de Colombia, medio de pago y aceptación de términos. Validación en español con foco en el primer error, `autocomplete` y aviso visible de tienda de demostración.
- **`/pedido-confirmado`**: número de pedido, productos, totales, datos de envío y botón "Enviar pedido por WhatsApp" con todo el pedido. El carrito se vacía al confirmar.
- El panel lateral enlaza a "Finalizar compra" y "Ver carrito". El botón flotante de WhatsApp se oculta en las tres páginas de compra, porque ya tienen el suyo.

## Archivos tocados
- **Nuevos**: `src/app/carrito/page.tsx`, `src/app/checkout/page.tsx`, `src/app/pedido-confirmado/page.tsx`, `src/components/CartLine.tsx`, `CartView.tsx`, `CheckoutForm.tsx`, `OrderConfirmation.tsx`, `OrderTotals.tsx`, `src/lib/order.ts`, `src/data/colombia.ts`.
- **Modificados**: `src/context/CartContext.tsx`, `src/types.ts` (`stock` en `CartItem`), `src/data/store.ts` (`shippingCost`, medios de pago con `id`), `src/components/CartDrawer.tsx`, `ProductInfo.tsx`, `WhatsAppButton.tsx`, `CLAUDE.md`, `README.md`, `docs/DECISIONES.md`, `docs/PENDIENTES-CLIENTE.md`.

## Decisiones y dudas abiertas
- Todas las decisiones de esta fase son `[AUTÓNOMA]`: ver `docs/DECISIONES.md`, "Fase 4".
- Los links a `/terminos` y `/privacidad` del checkout dan 404 hasta la fase 5.
- **Para Juan Camilo**: el costo de envío fijo ($12.000) y que el pedido real se cierre por WhatsApp (sin pasarela) son supuestos. Quedan en `docs/PENDIENTES-CLIENTE.md`.

## Cómo probarlo
1. `npm run build` y `npm run lint` limpios; `npm run dev`.
2. Agregar productos, recargar la página: el carrito sigue. Con la talla XL de la chaqueta (stock 2), el "+" se deshabilita en 2.
3. `/carrito`: con más de $200.000 el envío dice "Gratis"; solo con la gorra ($59.900) dice $12.000 y "Te faltan…". Revisar el mensaje de "Pedir por WhatsApp".
4. `/checkout`: "Confirmar pedido" vacío muestra 10 errores y el foco va a Nombre. Un celular que no empieza por 3 da error.
5. Completar y confirmar: lleva a `/pedido-confirmado`, el carrito queda vacío y "Enviar pedido por WhatsApp" lleva el pedido completo.
6. En 390px: el resumen del checkout es plegable, no hay scroll horizontal y no aparece el botón flotante de WhatsApp.

## Reporte del revisor (ronda 2 de 2)

```
VEREDICTO: APROBADO

BLOQUEANTES: ninguno.

MENORES:
- CheckoutForm: el NIT con dígito de verificación ("900123456-7") no pasaba la validación → corregido (acepta "-dígito").
- OrderConfirmation: si el pedido guardado no tenía customer o totals, la página fallaba → corregido (se valida y muestra "no hay pedido reciente").
- Links a /terminos y /privacidad dan 404 hasta la fase 5 (anotado en DECISIONES.md).

Ronda 1 (CAMBIOS REQUERIDOS) verificada: shippingCost en PENDIENTES-CLIENTE.md (bloqueante), correo prometido,
<p> dentro de <dl>, WhatsApp flotante sobre el resumen en móvil e inputMode con pasaporte: todo corregido.

VERIFICADO:
- build: ok (44 páginas) · lint: ok · decisiones cumplidas: sí
- 390px y 1440px sin scroll horizontal; localStorage con línea inválida y qty > stock: se descarta y se limita;
  checkout vacío: 10 errores y foco en firstName; confirmación vacía el carrito y sobrevive a recargar;
  HTML en el nombre se muestra escapado; sin errores de hidratación.
```
