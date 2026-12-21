# Esquema de base de datos (borrador)

Diseño para la fase 7 (Supabase / Postgres). **Todavía no se implementa.**
Los tipos de `src/types.ts` ya tienen esta forma para que el cambio sea directo.

Convenciones: nombres en inglés y snake_case, `id uuid` con `gen_random_uuid()`,
`created_at timestamptz default now()`, precios en pesos colombianos como `integer` (sin decimales).

## categories
| Columna | Tipo | Notas |
|---|---|---|
| id | uuid PK | |
| slug | text unique | `ropa`, `zapatos`… se usa en la URL |
| name | text | |
| tagline | text | texto corto de la tarjeta |
| position | integer | orden en menús y portada |
| image_url | text null | foto de la categoría (reemplaza la ilustración `art`) |
| created_at | timestamptz | |

## products
| Columna | Tipo | Notas |
|---|---|---|
| id | uuid PK | |
| slug | text unique | se usa en `/producto/[slug]` |
| name | text | |
| brand | text | filtro por marca (fase 2) |
| category_id | uuid FK → categories.id | |
| price | integer | precio actual |
| compare_at_price | integer null | precio anterior, para mostrar descuento |
| description | text | |
| color | text | nombre del color, filtro por color |
| badge | text null | `Nuevo`, `Top`, `Oferta` (check constraint) |
| is_active | boolean default true | ocultar sin borrar |
| created_at | timestamptz | orden "novedad" |

Índices: `category_id`, `is_active`, `created_at`.

## product_variants
Una fila por talla. Los productos sin talla tienen una sola variante con `size = 'Única'`.

| Columna | Tipo | Notas |
|---|---|---|
| id | uuid PK | |
| product_id | uuid FK → products.id on delete cascade | |
| size | text | `S`, `M`, `40`, `Única`… |
| stock | integer default 0 | check `stock >= 0` |
| sku | text unique | |
| position | integer | orden de las tallas |

Único: (`product_id`, `size`).

## product_images
| Columna | Tipo | Notas |
|---|---|---|
| id | uuid PK | |
| product_id | uuid FK → products.id on delete cascade | |
| url | text | archivo en Supabase Storage |
| alt | text | texto alternativo |
| position | integer | 0 = imagen principal |

## profiles (usuarios)
Los usuarios los maneja Supabase Auth (`auth.users`). Esta tabla guarda los datos extra.

| Columna | Tipo | Notas |
|---|---|---|
| id | uuid PK FK → auth.users.id on delete cascade | |
| full_name | text | |
| phone | text | para coordinar entregas por WhatsApp |
| document_id | text null | cédula, si la pasarela la pide |
| role | text default 'customer' | `customer` o `admin` (panel de productos) |
| created_at | timestamptz | |

Direcciones: por ahora se guardan en cada pedido. Si el cliente quiere "mis direcciones", se agrega una tabla `addresses`.

## orders
| Columna | Tipo | Notas |
|---|---|---|
| id | uuid PK | |
| number | bigint generated identity | número de pedido visible (`#1001`) |
| user_id | uuid null FK → profiles.id | null = compra como invitado |
| status | text | `pendiente`, `pagado`, `enviado`, `entregado`, `cancelado` |
| channel | text | `web` o `whatsapp` |
| customer_name | text | |
| customer_email | text | |
| customer_phone | text | |
| delivery_method | text | `domicilio` o `recoger` (recoger en tienda: envío 0 y sin dirección) |
| shipping_address | text null | null si `delivery_method = 'recoger'` |
| shipping_city | text null | |
| shipping_department | text null | |
| shipping_notes | text null | |
| subtotal | integer | |
| shipping_cost | integer | 0 si supera el envío gratis o si se recoge en tienda |
| total | integer | |
| payment_method | text | `tarjeta`, `pse`, `nequi`, `contra_entrega` |
| payment_reference | text null | id de la transacción en la pasarela |
| created_at | timestamptz | |

## order_items
Copia de los datos del producto al momento de la compra (si luego cambia el precio, el pedido no cambia).
Tiene la misma forma que `CartItem` en `src/types.ts`.

| Columna | Tipo | Notas |
|---|---|---|
| id | uuid PK | |
| order_id | uuid FK → orders.id on delete cascade | |
| product_id | uuid null FK → products.id on delete set null | |
| variant_id | uuid null FK → product_variants.id on delete set null | |
| product_name | text | copia |
| size | text | copia |
| unit_price | integer | copia |
| qty | integer | check `qty > 0` |
| image_url | text null | copia |

## Creación del pedido: el servidor revalida todo (fase 7)
El carrito vive en el navegador (`localStorage`), así que sus precios y cantidades **no son confiables**:
cualquiera puede editarlos. Al crear el pedido, una función del servidor (Route Handler o función de Postgres)
recibe solo `variant_id` y `qty` por línea, más los datos del cliente y la forma de entrega, y:
1. Lee de la base el precio vigente de cada variante (`products.price`) y descarta el precio que mande el navegador.
2. Verifica que el producto esté activo y que haya stock suficiente (`product_variants.stock >= qty`), y lo descuenta en la misma transacción (`select … for update`) para que dos compras simultáneas no vendan la misma unidad.
3. Recalcula subtotal, envío (según `delivery_method` y el mínimo de envío gratis) y total.
4. Si algo cambió (precio distinto, sin stock), rechaza el pedido y devuelve qué cambió, para que el carrito se actualice y el cliente confirme de nuevo.
5. Solo entonces inserta `orders` y `order_items` con los valores del servidor.

## Seguridad (RLS), a definir en fase 7
- Catálogo (`categories`, `products`, `product_variants`, `product_images`): lectura pública; escritura solo `role = 'admin'`.
- `profiles`: cada usuario lee y edita solo su fila.
- `orders` / `order_items`: el usuario ve solo sus pedidos; el admin ve todos. La creación pasa por una función del servidor que valida precios y stock.

## Fuera de este borrador (por decidir)
- Favoritos (`favorites`: user_id + product_id).
- Cupones y descuentos (ej. 10% de la newsletter).
- Suscriptores de la newsletter.
