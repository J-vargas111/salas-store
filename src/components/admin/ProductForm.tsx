'use client'

import { useState, type FormEvent, type ReactNode } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Minus, Plus, Trash2 } from 'lucide-react'
import ConfirmDialog from '@/components/admin/ConfirmDialog'
import PageHeader from '@/components/admin/PageHeader'
import PhotoManager from '@/components/admin/PhotoManager'
import Select from '@/components/Select'
import { deleteProduct, saveProduct, uniqueSlug } from '@/lib/admin/products'
import { deletePhotos, isStoredPhoto } from '@/lib/admin/photos'
import { StorageFullError } from '@/lib/admin/storage'
import { formatCOP } from '@/lib/format'
import { slugify } from '@/lib/slug'
import type { Badge, Category, Product, ProductImage } from '@/types'

const TEMPLATES: { label: string; sizes: string[] }[] = [
  { label: 'S – XL', sizes: ['S', 'M', 'L', 'XL'] },
  { label: '28 – 36', sizes: ['28', '30', '32', '34', '36'] },
  { label: '38 – 44', sizes: ['38', '39', '40', '41', '42', '43', '44'] },
  { label: 'Única', sizes: ['Única'] },
]
const BADGES: Badge[] = ['Nuevo', 'Top', 'Oferta']

interface SizeRow {
  size: string
  stock: string
  /** Variante existente (se conservan id y SKU). */
  id?: string
  sku?: string
}

type Field = 'name' | 'brand' | 'category_id' | 'price' | 'compare' | 'color' | 'description' | 'sizes' | 'photos'
type Errors = Partial<Record<Field, string>>

// Acepta 189000 o 189.000 (punto solo como separador de miles, en grupos de 3).
const toInt = (s: string) => (/^(\d+|\d{1,3}(\.\d{3})+)$/.test(s.trim()) ? Number(s.trim().replace(/\./g, '')) : NaN)

interface Props {
  seedProducts: Product[]
  products: Product[]
  categories: Category[]
  product?: Product
}

/** Crear o editar un producto (fotos, datos, tallas con stock, activo). Se guarda en el navegador. */
export default function ProductForm({ seedProducts, products, categories, product }: Props) {
  const router = useRouter()
  const isNew = !product
  const [name, setName] = useState(product?.name ?? '')
  const [brand, setBrand] = useState(product?.brand ?? '')
  const [categoryId, setCategoryId] = useState(product?.category_id ?? '')
  const [price, setPrice] = useState(product ? String(product.price) : '')
  const [compare, setCompare] = useState(product?.compare_at_price ? String(product.compare_at_price) : '')
  const [color, setColor] = useState(product?.color ?? '')
  const [description, setDescription] = useState(product?.description ?? '')
  const [badge, setBadge] = useState<Badge | ''>(product?.badge ?? '')
  const [active, setActive] = useState(product?.is_active ?? true)
  const [images, setImages] = useState<ProductImage[]>(product?.images ?? [])
  const [sizes, setSizes] = useState<SizeRow[]>(product?.variants.map((v) => ({ size: v.size, stock: String(v.stock), id: v.id, sku: v.sku })) ?? [])
  const [newSize, setNewSize] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [saveError, setSaveError] = useState('')
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [pendingTemplate, setPendingTemplate] = useState<{ label: string; sizes: string[]; removed: string[] } | null>(null)

  const slug = product?.slug ?? uniqueSlug(name, products)

  const setTemplate = (list: string[]) =>
    setSizes((rows) => list.map((size) => rows.find((r) => r.size === size) ?? { size, stock: '0' }))

  // Si la plantilla quita tallas con stock, pide confirmación nombrándolas; si no, aplica directo.
  const applyTemplate = (t: { label: string; sizes: string[] }) => {
    const removed = sizes.filter((r) => !t.sizes.includes(r.size) && Number(r.stock) > 0).map((r) => r.size)
    if (removed.length > 0) setPendingTemplate({ ...t, removed })
    else setTemplate(t.sizes)
  }

  const addSize = () => {
    const size = newSize.trim()
    if (!size) return
    if (sizes.some((r) => r.size.toLowerCase() === size.toLowerCase())) {
      setErrors((e) => ({ ...e, sizes: `La talla ${size} ya está en la lista.` }))
      return
    }
    setSizes((rows) => [...rows, { size, stock: '0' }])
    setNewSize('')
  }

  const setStock = (i: number, stock: string) => setSizes((rows) => rows.map((r, j) => (j === i ? { ...r, stock } : r)))

  const validate = (): Errors => {
    const e: Errors = {}
    if (name.trim().length < 3) e.name = 'Escribe el nombre (mínimo 3 caracteres).'
    if (!brand.trim()) e.brand = 'Escribe la marca.'
    if (!categoryId) e.category_id = 'Elige la categoría.'
    const p = toInt(price)
    if (!(p > 0)) e.price = 'Escribe el precio en pesos, sin centavos (ej. 189900).'
    if (compare.trim()) {
      const c = toInt(compare)
      if (!(c > 0)) e.compare = 'Escribe el precio anterior en pesos o déjalo vacío.'
      else if (p > 0 && c <= p) e.compare = 'El precio anterior debe ser mayor que el precio actual.'
    }
    if (!color.trim()) e.color = 'Escribe el color (se usa en los filtros de la tienda).'
    if (description.trim().length < 10) e.description = 'Escribe una descripción (mínimo 10 caracteres).'
    if (sizes.length === 0) e.sizes = 'Agrega al menos una talla (usa "Única" si no tiene tallas).'
    else if (sizes.some((r) => !(toInt(r.stock) >= 0))) e.sizes = 'El stock de cada talla debe ser un número entero, 0 o más.'
    return e
  }

  const submit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    const found = validate()
    setErrors(found)
    setSaveError('')
    const first = Object.keys(found)[0]
    if (first) {
      ev.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    const id = product?.id ?? `n${Date.now().toString(36)}`
    const category = categories.find((c) => c.id === categoryId)
    const next: Product = {
      id,
      slug,
      name: name.trim(),
      brand: brand.trim(),
      category_id: categoryId,
      price: toInt(price),
      compare_at_price: compare.trim() ? toInt(compare) : undefined,
      description: description.trim(),
      color: color.trim(),
      badge: badge || undefined,
      is_active: active,
      created_at: product?.created_at ?? new Date().toISOString(),
      images: images.map((img, i) => ({ ...img, position: i, alt: img.alt || name.trim() })),
      variants: sizes.map((r) => ({
        id: r.id ?? `${id}-${slugify(r.size) || 'talla'}`,
        size: r.size,
        stock: toInt(r.stock),
        sku: r.sku ?? `SS-${id.toUpperCase()}-${(slugify(r.size) || 'T').toUpperCase()}`,
      })),
      art: product?.art ?? category?.art ?? { kind: 'tee', color: '#111111', bg: '#e4dccd' },
    }
    try {
      saveProduct(seedProducts, next)
    } catch (err) {
      setSaveError(err instanceof StorageFullError ? err.message : 'No se pudo guardar. Intenta de nuevo.')
      return
    }
    router.push('/admin/productos?guardado=1')
  }

  const remove = () => {
    if (!product) return
    deleteProduct(seedProducts, product.id)
    // Fotos subidas en esta edición que no alcanzaron a guardarse.
    void deletePhotos(images.map((i) => i.url).filter((u) => isStoredPhoto(u) && !product.images.some((p) => p.url === u)))
    router.push('/admin/productos?guardado=borrado')
  }

  const inactivate = () => {
    if (!product) return
    try {
      saveProduct(seedProducts, { ...product, is_active: false })
    } catch (err) {
      setSaveError(err instanceof StorageFullError ? err.message : 'No se pudo guardar.')
      return
    }
    router.push('/admin/productos?guardado=1')
  }

  const p = toInt(price)
  const c = toInt(compare)
  const off = p > 0 && c > p ? Math.round((1 - p / c) * 100) : 0

  return (
    <>
      <Link href="/admin/productos" className="mb-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-smoke hover:text-ink">
        <ArrowLeft size={16} aria-hidden="true" /> Productos
      </Link>
      <PageHeader title={isNew ? 'Nuevo producto' : 'Editar producto'} description={product?.name} />

      <form onSubmit={submit} noValidate className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <Card title="Fotos">
            <PhotoManager images={images} onChange={setImages} originalUrls={product?.images.map((i) => i.url) ?? []} productName={name} art={product?.art ?? categories.find((x) => x.id === categoryId)?.art} />
          </Card>

          <Card title="Información">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field id="name" label="Nombre" error={errors.name}>
                  <input id="p-name" name="name" value={name} onChange={(e) => setName(e.target.value)} className={inputClass(errors.name)} {...ariaFor('name', errors.name)} />
                </Field>
                <p className="mt-1.5 text-xs text-smoke">
                  {isNew ? <>Dirección: /producto/{name.trim() ? slug : '…'}</> : <>Dirección: /producto/{slug} · no cambia al editar el nombre.</>}
                </p>
              </div>
              <Field id="brand" label="Marca" error={errors.brand}>
                <input id="p-brand" name="brand" value={brand} onChange={(e) => setBrand(e.target.value)} className={inputClass(errors.brand)} {...ariaFor('brand', errors.brand)} />
              </Field>
              <Field id="category_id" label="Categoría" error={errors.category_id}>
                <Select id="p-category_id" name="category_id" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className={inputClass(errors.category_id)} {...ariaFor('category_id', errors.category_id)}>
                  <option value="" disabled>Elige…</option>
                  {categories.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
                </Select>
              </Field>
              <Field id="color" label="Color" error={errors.color}>
                <input id="p-color" name="color" value={color} onChange={(e) => setColor(e.target.value)} placeholder="Ej. Negro" className={inputClass(errors.color)} {...ariaFor('color', errors.color)} />
              </Field>
              <Field id="badge" label="Etiqueta (opcional)">
                <Select id="p-badge" name="badge" value={badge} onChange={(e) => setBadge(e.target.value as Badge | '')} className={inputClass()}>
                  <option value="">Sin etiqueta</option>
                  {BADGES.map((b) => <option key={b} value={b}>{b}</option>)}
                </Select>
              </Field>
              <div className="sm:col-span-2">
                <Field id="description" label="Descripción" error={errors.description}>
                  <textarea id="p-description" name="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={4} className={`${inputClass(errors.description)} h-auto py-3`} {...ariaFor('description', errors.description)} />
                </Field>
              </div>
            </div>
          </Card>

          <Card title="Tallas y stock">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="text-sm text-smoke">Plantillas:</span>
              {TEMPLATES.map((t) => (
                <button key={t.label} type="button" onClick={() => applyTemplate(t)} className="h-11 rounded-full border-2 border-ink/15 px-4 text-sm font-bold transition hover:border-ink">
                  {t.label}
                </button>
              ))}
            </div>
            {sizes.length > 0 && (
              <ul className="divide-y divide-ink/10 rounded-xl border border-ink/10">
                {sizes.map((r, i) => (
                  <li key={r.size} className="flex items-center gap-3 px-3 py-2">
                    <span className="w-16 font-bold">{r.size}</span>
                    <div className="flex items-center">
                      <button type="button" onClick={() => setStock(i, String(Math.max(0, (toInt(r.stock) || 0) - 1)))} aria-label={`Restar 1 a la talla ${r.size}`} className="grid h-11 w-11 place-items-center rounded-l-lg border-2 border-r-0 border-ink/10 hover:bg-bone">
                        <Minus size={15} />
                      </button>
                      <input
                        value={r.stock}
                        onChange={(e) => setStock(i, e.target.value)}
                        inputMode="numeric"
                        aria-label={`Stock de la talla ${r.size}`}
                        className="h-11 w-16 border-2 border-ink/10 bg-white text-center text-base outline-none focus:border-ink"
                      />
                      <button type="button" onClick={() => setStock(i, String((toInt(r.stock) || 0) + 1))} aria-label={`Sumar 1 a la talla ${r.size}`} className="grid h-11 w-11 place-items-center rounded-r-lg border-2 border-l-0 border-ink/10 hover:bg-bone">
                        <Plus size={15} />
                      </button>
                    </div>
                    <span className="flex-1 text-sm text-smoke">und.</span>
                    <button type="button" onClick={() => setSizes((rows) => rows.filter((_, j) => j !== i))} aria-label={`Quitar la talla ${r.size}`} className="grid h-11 w-11 place-items-center rounded-full text-smoke transition hover:bg-blood/10 hover:text-blood">
                      <Trash2 size={17} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-3 flex gap-2">
              <label htmlFor="p-new-size" className="sr-only">Nueva talla</label>
              <input
                id="p-new-size"
                name="sizes"
                value={newSize}
                onChange={(e) => setNewSize(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    addSize()
                  }
                }}
                placeholder="Otra talla, ej. 45"
                className={`${inputClass(errors.sizes)} max-w-[200px]`}
                aria-invalid={!!errors.sizes}
                aria-describedby={errors.sizes ? 'p-sizes-error' : undefined}
              />
              <button type="button" onClick={addSize} className="h-12 rounded-xl border-2 border-ink/15 px-4 font-bold transition hover:border-ink">Agregar</button>
            </div>
            {errors.sizes && <p id="p-sizes-error" className="mt-2 text-sm font-semibold text-blood">{errors.sizes}</p>}
          </Card>
        </div>

        <div className="space-y-6 lg:sticky lg:top-8">
          <Card title="Precio">
            <div className="space-y-4">
              <Field id="price" label="Precio (COP)" error={errors.price}>
                <input id="p-price" name="price" value={price} onChange={(e) => setPrice(e.target.value)} inputMode="numeric" placeholder="189900" className={inputClass(errors.price)} {...ariaFor('price', errors.price)} />
              </Field>
              <Field id="compare" label="Precio anterior (opcional)" error={errors.compare}>
                <input id="p-compare" name="compare" value={compare} onChange={(e) => setCompare(e.target.value)} inputMode="numeric" placeholder="249900" className={inputClass(errors.compare)} {...ariaFor('compare', errors.compare)} />
              </Field>
              {p > 0 && (
                <p className="text-sm text-smoke">
                  Se verá: <b className="text-ink">{formatCOP(p)}</b>
                  {off > 0 && <> · antes {formatCOP(c)} · <b className="text-blood">-{off}%</b></>}
                </p>
              )}
            </div>
          </Card>

          <Card title="Estado">
            <div className="flex min-h-11 items-center justify-between gap-3">
              <label htmlFor="p-is_active" className="cursor-pointer">
                <span className="block font-semibold">Producto activo</span>
                <span className="block text-sm text-smoke">{active ? 'Se mostraría en la tienda.' : 'Inactivo: oculto de la tienda.'}</span>
              </label>
              <input id="p-is_active" type="checkbox" name="is_active" checked={active} onChange={(e) => setActive(e.target.checked)} className="h-6 w-6 shrink-0 cursor-pointer accent-ink" />
            </div>
          </Card>

          {saveError && <p role="alert" className="rounded-xl bg-blood/10 px-4 py-3 text-sm font-semibold text-blood">{saveError}</p>}

          <div className="space-y-2">
            <button type="submit" className="flex h-12 w-full items-center justify-center rounded-full bg-ink font-bold text-bone transition hover:bg-ink/85">
              {isNew ? 'Crear producto' : 'Guardar cambios'}
            </button>
            <Link href="/admin/productos" className="flex h-12 w-full items-center justify-center rounded-full border-2 border-ink/15 font-bold transition hover:border-ink">
              Cancelar
            </Link>
            {!isNew && (
              <button type="button" onClick={() => setConfirmDelete(true)} className="flex h-12 w-full items-center justify-center gap-2 rounded-full font-bold text-blood transition hover:bg-blood/10">
                <Trash2 size={17} aria-hidden="true" /> Borrar producto
              </button>
            )}
          </div>
        </div>
      </form>

      {pendingTemplate && (
        <ConfirmDialog
          title={`¿Aplicar la plantilla ${pendingTemplate.label}?`}
          onClose={() => setPendingTemplate(null)}
          actions={[
            {
              label: 'Aplicar y quitar',
              tone: 'danger',
              onClick: () => {
                setTemplate(pendingTemplate.sizes)
                setPendingTemplate(null)
              },
            },
          ]}
        >
          Se quitarán {pendingTemplate.removed.length === 1 ? 'la talla' : 'las tallas'}{' '}
          <strong className="text-ink">{pendingTemplate.removed.join(', ')}</strong>, que{' '}
          {pendingTemplate.removed.length === 1 ? 'tiene' : 'tienen'} stock. El cambio se guarda al guardar el producto.
        </ConfirmDialog>
      )}

      {confirmDelete && product && (
        <ConfirmDialog
          title={`¿Borrar "${product.name}"?`}
          onClose={() => setConfirmDelete(false)}
          actions={[
            ...(product.is_active ? [{ label: 'Marcar inactivo', onClick: inactivate }] : []),
            { label: 'Borrar', tone: 'danger' as const, onClick: remove },
          ]}
        >
          Borrar no se puede deshacer y se pierden sus fotos.{product.is_active && ' Si solo quieres ocultarlo de la tienda, márcalo como inactivo.'}
        </ConfirmDialog>
      )}
    </>
  )
}

const inputClass = (error?: string) =>
  `h-12 w-full rounded-xl border-2 bg-white px-4 text-base outline-none transition focus:border-ink ${error ? 'border-blood' : 'border-ink/10'}`

const ariaFor = (field: string, error?: string) => ({ 'aria-invalid': !!error, 'aria-describedby': error ? `p-${field}-error` : undefined })

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={`p-${id}`} className="mb-1.5 block text-sm font-bold">{label}</label>
      {children}
      {error && <p id={`p-${id}-error`} className="mt-1.5 text-sm font-semibold text-blood">{error}</p>}
    </div>
  )
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-ink/10 bg-white p-5 sm:p-6">
      <h2 className="mb-4 font-extrabold">{title}</h2>
      {children}
    </section>
  )
}
