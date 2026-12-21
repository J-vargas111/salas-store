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

## Forma de trabajo

### Ahorro de tokens
- **Caveman activo**: respuestas en el chat cortas y directas, sin relleno. Primero la respuesta y después, solo si hace falta, el porqué.
- Caveman aplica **solo al chat**. El código, los comentarios, los mensajes de commit, el README y los textos de la interfaz se escriben normal y completos, en español.
- **RTK**: los comandos de shell pasan por RTK (hook global). Para ver el ahorro: `rtk gain`.
- No volver a leer archivos completos si ya están en contexto. Leer solo el rango que se necesita.
- No pegar en el chat logs largos de `npm install` o `npm run build`: resumir el error en 1–3 líneas.

### Antes de construir: grill-me
- Toda funcionalidad nueva o cambio grande (una página nueva, el checkout, un CMS, un router) empieza con `/grill-me`. Se resuelven las dudas antes de escribir código.
- Los cambios chicos (colores, textos, espaciados, bugs puntuales) no necesitan grill-me.
- Lo que se decide en el grilling se anota en `docs/DECISIONES.md`: una línea por decisión, con la fecha.

### Ciclo por fase
1. Rama nueva por fase: `git checkout -b fase/<nombre>`.
2. Implementar solo lo acordado en esa fase. Nada de refactors no pedidos.
3. Al terminar, pasar las verificaciones:
   - `npm run build` sin errores de TypeScript.
   - `npm run lint` limpio.
   - La página se ve bien en 390px y 1440px.
4. Escribir `docs/REVISION.md` (reemplazarlo en cada fase) con:
   - Qué se hizo (máximo 5 viñetas).
   - Archivos tocados.
   - Decisiones tomadas y dudas abiertas.
   - Cómo probarlo (pasos).
5. Commit y **parar**. No arrancar la siguiente fase hasta que Juan Camilo dé el visto bueno; él revisa cada fase con Claude (chat) usando `docs/REVISION.md` y `git diff main`.
