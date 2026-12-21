# Revisión — Fase 5: Páginas restantes

Rama: `fase/paginas` (sale de `desarrollo`). Modo autónomo: decisiones marcadas `[AUTÓNOMA]` en `docs/DECISIONES.md`.

## Qué se hizo
- Páginas de ayuda y legales con una plantilla común (`ContentPage`): `/envios`, `/cambios-y-devoluciones`, `/preguntas-frecuentes` (acordeones), `/guia-de-tallas`, `/terminos` y `/privacidad`. Los textos largos están en `src/data/content.ts` y toman envío, plazos, pagos y contacto de `store.ts` mediante marcadores.
- Términos y privacidad son plantillas de ejemplo (Ley 1480 de 2011 y Ley 1581 de 2012) con un aviso visible. Envíos y cambios llevan un aviso de "condiciones de ejemplo".
- `/nosotros` (encabezado propio, `BrandStory` y `Benefits`) y `/contacto` (canales y un formulario que abre WhatsApp con el mensaje).
- Favoritos reales en `localStorage`: el corazón funciona en la tarjeta y en la página de producto, el navbar muestra un contador y existe `/favoritos`. `/cuenta` y `/cuenta/registro` son solo interfaz: validan y avisan que es una demo.
- Página 404 propia con buscador y categorías. Los links del footer y del menú móvil quedaron conectados.

## Archivos tocados
- Nuevos:
  - `src/app/{nosotros,contacto,envios,cambios-y-devoluciones,preguntas-frecuentes,terminos,privacidad,guia-de-tallas,favoritos,cuenta,cuenta/registro}/page.tsx` y `src/app/not-found.tsx`.
  - Componentes: `ContentPage`, `SizeGuideTable`, `FavoriteButton`, `FavoritesView`, `FormField`, `ContactForm` y `AuthForm`.
  - `src/data/content.ts`, `src/lib/store-text.ts` y `src/lib/favorites.ts`.
- Modificados:
  - `src/data/store.ts`: correo, horario, razón social, NIT, `deliveryTime`, `returnDays` y links del footer.
  - `Navbar.tsx`, `ProductCard.tsx` y `ProductInfo.tsx` (estos dos usan ahora `FavoriteButton`, y `ProductInfo` además `SizeGuideTable` y `fillStoreText`).
  - Docs: `CLAUDE.md`, `README.md`, `docs/DECISIONES.md` y `docs/PENDIENTES-CLIENTE.md`.

## Decisiones y dudas abiertas
- Todas están en `docs/DECISIONES.md`, sección "Fase 5".
- Corrección de paso: los medios de pago ya no salen en minúscula ("PSE, Nequi" en lugar de "pse, nequi"). Esto también arregla la página de producto.
- Dudas para el cliente: textos legales (deben pasar por un abogado), plazos de envío y cambios, correo, horario, razón social y NIT. Todo está en `PENDIENTES-CLIENTE.md`.

## Cómo probarlo
1. `npm run build && npm run start`.
2. Footer: abrir cada link de Ayuda y Empresa.
3. Tocar el corazón de 2 productos en `/tienda`. El contador del navbar sube. En `/favoritos` aparecen los 2, también después de recargar. Quitar uno desde ahí.
4. `/contacto`: enviar vacío muestra los errores. Con datos, abre WhatsApp con el mensaje.
5. `/cuenta/registro`: enviar vacío muestra 4 errores. Con datos, muestra el aviso de demostración.
6. `/cualquier-cosa`: aparece la 404. Buscar "reloj" lleva a `/tienda?q=reloj`.
7. Revisar todo en 390px y en 1440px.

Verificado con Chrome headless (1440 y 390): 12 páginas responden 200 con un solo `h1`, sin desborde horizontal y sin marcadores sin llenar. También se probaron el `noindex`, la 404 (estado y buscador), el flujo de favoritos, los formularios, el footer sin `#`, el menú móvil, los objetivos táctiles de 44px o más y la consola sin errores.

## Reporte del revisor (ronda 1)
```
VEREDICTO: APROBADO

BLOQUEANTES: Ninguno.

MENORES (todos corregidos después del reporte):
- Envíos y cambios mostraban políticas inventadas como reales → aviso "Condiciones de ejemplo" (flag `sample`).
- "30 días" y "2 a 5 días hábiles" repetidos → marcadores {returnDays} y {deliveryTime} desde store.ts.
- aria-label "Favoritos, 1 productos" → concordancia en singular.
- FAQ nombraba páginas sin enlazarlas → links en las respuestas.
- Privacidad decía que se recolectan los favoritos (hoy solo están en el navegador) → quitado.

VERIFICADO: build ok (55 páginas) · lint ok · decisiones cumplidas · 12 rutas 200 · 404 propia en rutas,
productos y categorías inexistentes · noindex en favoritos y cuenta · footer sin '#' · favoritos con
localStorage sin errores de hidratación · 390px sin scroll horizontal · objetivos ≥44px · cuenta no
simula login · contacto abre WhatsApp · tablas con caption y scope · datos solo desde catalog.ts/store.ts.
```
