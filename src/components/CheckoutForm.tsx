'use client'

import { useState, type FormEvent, type ReactNode } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ChevronDown, Info, Lock, MapPin, Store, Truck, type LucideIcon } from 'lucide-react'
import CartLine from '@/components/CartLine'
import OrderTotals from '@/components/OrderTotals'
import Select from '@/components/Select'
import { useCart } from '@/context/CartContext'
import { departments, documentTypes } from '@/data/colombia'
import { store } from '@/data/store'
import { formatCOP } from '@/lib/format'
import { saveOrderToInbox } from '@/lib/order-inbox'
import { LAST_ORDER_KEY, newOrderNumber, orderTotals, type Customer, type Delivery, type Order } from '@/lib/order'

type Field = keyof Customer | 'payment' | 'terms' | 'delivery'
type Errors = Partial<Record<Field, string>>

const DELIVERY_OPTIONS: { id: Delivery; label: string; hint: string; icon: LucideIcon }[] = [
  { id: 'domicilio', label: 'Envío a domicilio', hint: `Gratis desde ${formatCOP(store.freeShippingFrom)}`, icon: Truck },
  { id: 'recoger', label: 'Recoger en tienda (gratis)', hint: 'Listo para recoger en el local', icon: Store },
]

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Valida el formulario. Devuelve los errores por campo (vacío si todo está bien). */
function validate(data: FormData): Errors {
  const v = (k: Field) => String(data.get(k) ?? '').trim()
  const errors: Errors = {}
  if (!v('firstName')) errors.firstName = 'Escribe tu nombre.'
  if (!v('lastName')) errors.lastName = 'Escribe tus apellidos.'
  if (!EMAIL.test(v('email'))) errors.email = 'Escribe un correo válido, ej. nombre@correo.com.'
  if (!/^3\d{9}$/.test(v('phone').replace(/\D/g, ''))) errors.phone = 'Escribe un celular de 10 dígitos que empiece por 3.'
  // Sin puntos; el NIT puede llevar el dígito de verificación con guion (900123456-7).
  if (!/^[A-Za-z0-9]{5,12}(-\d)?$/.test(v('documentNumber'))) errors.documentNumber = 'Escribe el número de documento sin puntos (5 a 12 caracteres; el NIT puede llevar -dígito).'
  // Recogiendo en tienda no se pide dirección.
  if (v('delivery') !== 'recoger') {
    if (!v('department')) errors.department = 'Elige el departamento.'
    if (!v('city')) errors.city = 'Escribe la ciudad o municipio.'
    if (v('address').length < 5) errors.address = 'Escribe la dirección completa, ej. Calle 10 # 20-30.'
  }
  if (!v('payment')) errors.payment = 'Elige cómo quieres pagar.'
  if (!data.get('terms')) errors.terms = 'Debes aceptar los términos y la política de privacidad.'
  return errors
}

/** Página /checkout (solo interfaz: no cobra nada). */
export default function CheckoutForm() {
  const router = useRouter()
  const { items, ready, clear } = useCart()
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)
  // Teclado numérico solo para documentos que son solo números (el pasaporte lleva letras).
  const [documentType, setDocumentType] = useState('CC')
  const [delivery, setDelivery] = useState<Delivery>('domicilio')
  const pickup = delivery === 'recoger'
  const totals = orderTotals(items, delivery)
  const count = items.reduce((n, i) => n + i.qty, 0)

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const found = validate(data)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    const v = (k: string) => String(data.get(k) ?? '').trim()
    const order: Order = {
      number: newOrderNumber(),
      created_at: new Date().toISOString(),
      items,
      totals,
      payment: v('payment'),
      customer: {
        firstName: v('firstName'),
        lastName: v('lastName'),
        email: v('email'),
        phone: v('phone').replace(/\D/g, ''),
        documentType: v('documentType'),
        documentNumber: v('documentNumber'),
        // Recogiendo en tienda no se guarda la dirección (los campos ocultos pueden traer texto).
        department: pickup ? '' : v('department'),
        city: pickup ? '' : v('city'),
        address: pickup ? '' : v('address'),
        neighborhood: pickup ? '' : v('neighborhood'),
        notes: pickup ? '' : v('notes'),
      },
    }
    setSubmitting(true)
    // Copia para el panel de demo (/admin/pedidos), sin número de documento.
    saveOrderToInbox(order)
    try {
      sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order))
    } catch {
      // Sin sessionStorage la confirmación mostrará "no hay pedido reciente".
    }
    clear()
    router.push('/pedido-confirmado')
  }

  if (!ready || submitting) {
    return <p className="py-32 text-center text-smoke" role="status">{submitting ? 'Confirmando tu pedido…' : 'Cargando…'}</p>
  }

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-display text-5xl">TU CARRITO ESTÁ VACÍO</h1>
        <p className="mt-3 text-smoke">Agrega productos para finalizar la compra.</p>
        <Link href="/tienda" className="mt-8 inline-flex h-12 items-center rounded-full bg-ink px-6 font-bold text-bone transition hover:bg-blood">
          Ir a la tienda
        </Link>
      </section>
    )
  }

  const summary = (
    <>
      <ul className="divide-y divide-ink/10">
        {items.map((item) => <CartLine key={item.variant_id} item={item} readOnly />)}
      </ul>
      <div className="mt-4 border-t border-ink/10 pt-5">
        <OrderTotals totals={totals} />
      </div>
    </>
  )

  return (
    <section className="mx-auto max-w-[1320px] px-4 pb-20 pt-10 sm:px-6 lg:pb-28 lg:pt-14">
      <nav aria-label="Ruta de navegación" className="mb-6 text-sm text-smoke">
        <Link href="/carrito" className="transition hover:text-blood">Carrito</Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-ink">Finalizar compra</span>
      </nav>
      <h1 className="font-display text-5xl leading-none sm:text-6xl lg:text-7xl">FINALIZAR COMPRA</h1>

      <p className="mt-6 flex items-start gap-3 rounded-2xl bg-ink px-5 py-4 text-sm text-bone">
        <Info size={18} className="mt-0.5 shrink-0 text-blood" />
        <span>
          <b>Tienda de demostración:</b> no se cobra nada ni se envía ningún pedido real. El pago en línea se conecta en una fase posterior.
        </span>
      </p>

      {/* Resumen plegable en móvil */}
      <details className="group mt-6 rounded-2xl bg-sand/60 px-5 lg:hidden">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 font-bold [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-2">
            Ver resumen ({count} {count === 1 ? 'producto' : 'productos'})
            <ChevronDown size={18} className="transition-transform group-open:rotate-180" />
          </span>
          <span>{formatCOP(totals.total)}</span>
        </summary>
        <div className="pb-5">{summary}</div>
      </details>

      <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1fr_420px] lg:gap-16">
        <form onSubmit={submit} noValidate className="space-y-10">
          <Block title="1. Contacto">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input name="firstName" label="Nombre" autoComplete="given-name" error={errors.firstName} />
              <Input name="lastName" label="Apellidos" autoComplete="family-name" error={errors.lastName} />
              <Input name="email" label="Correo electrónico" type="email" autoComplete="email" inputMode="email" error={errors.email} />
              <Input name="phone" label="Celular" type="tel" autoComplete="tel-national" inputMode="numeric" placeholder="300 000 0000" error={errors.phone} />
              <SelectField name="documentType" label="Tipo de documento" value={documentType} onChange={(e) => setDocumentType(e.target.value)}>
                {documentTypes.map((d) => <option key={d.id} value={d.id}>{d.label}</option>)}
              </SelectField>
              <Input
                name="documentNumber"
                label="Número de documento"
                inputMode={documentType === 'CC' || documentType === 'NIT' ? 'numeric' : 'text'}
                error={errors.documentNumber}
              />
            </div>
          </Block>

          <Block title="2. Entrega">
            <fieldset className="mb-6">
              <legend className="sr-only">Forma de entrega</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {DELIVERY_OPTIONS.map(({ id, label, hint, icon: Icon }) => (
                  <label
                    key={id}
                    className="flex min-h-16 cursor-pointer items-center gap-3 rounded-xl border-2 border-ink/15 bg-white px-4 py-3 transition has-checked:border-ink"
                  >
                    <input
                      type="radio"
                      name="delivery"
                      value={id}
                      checked={delivery === id}
                      onChange={() => setDelivery(id)}
                      className="h-5 w-5 shrink-0 accent-ink"
                    />
                    <Icon size={20} className="shrink-0" aria-hidden="true" />
                    <span>
                      <span className="block font-semibold">{label}</span>
                      <span className="block text-sm text-smoke">{hint}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            {pickup && (
              <div className="flex items-start gap-3 rounded-2xl bg-sand/60 px-5 py-4">
                <MapPin size={20} className="mt-0.5 shrink-0 text-blood" aria-hidden="true" />
                <div className="text-[15px]">
                  <p className="font-bold">Recoge tu pedido en nuestro local</p>
                  <p className="mt-1">{store.pickupAddress}</p>
                  <p className="text-smoke">{store.pickupHours}</p>
                  <p className="mt-2 text-sm text-smoke">Te avisamos por WhatsApp cuando esté listo para recoger.</p>
                </div>
              </div>
            )}
            {/* Los campos de dirección se ocultan (no se desmontan) para no borrar lo escrito si el cliente cambia de opción. */}
            <div hidden={pickup}>
              <div className="grid gap-4 sm:grid-cols-2">
                <SelectField name="department" label="Departamento" defaultValue="" autoComplete="address-level1" error={errors.department}>
                  <option value="" disabled>Elige…</option>
                  {departments.map((d) => <option key={d} value={d}>{d}</option>)}
                </SelectField>
                <Input name="city" label="Ciudad o municipio" autoComplete="address-level2" error={errors.city} />
                <div className="sm:col-span-2">
                  <Input name="address" label="Dirección" autoComplete="street-address" placeholder="Calle 10 # 20-30, apto 501" error={errors.address} />
                </div>
                <Input name="neighborhood" label="Barrio (opcional)" />
                <Input name="notes" label="Indicaciones (opcional)" placeholder="Ej. portería, torre 2" />
              </div>
              <p className="mt-4 text-sm text-smoke">
                Envío {totals.shipping === 0 ? 'gratis' : `de ${formatCOP(totals.shipping)}`} · gratis desde {formatCOP(store.freeShippingFrom)}.
              </p>
            </div>
          </Block>

          <Block title="3. Pago">
            <fieldset aria-describedby={errors.payment ? 'payment-error' : undefined}>
              <legend className="sr-only">Medio de pago</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {store.paymentMethods.map((m) => (
                  <label
                    key={m.id}
                    className="flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border-2 border-ink/15 bg-white px-4 font-semibold transition has-checked:border-ink"
                  >
                    <input type="radio" name="payment" value={m.id} className="h-5 w-5 accent-ink" />
                    {m.label}
                  </label>
                ))}
              </div>
              {errors.payment && <p id="payment-error" className="mt-2 text-sm font-semibold text-blood">{errors.payment}</p>}
            </fieldset>
          </Block>

          <div>
            <label className="flex cursor-pointer items-start gap-3 text-sm">
              <input
                type="checkbox"
                name="terms"
                className="mt-0.5 h-5 w-5 shrink-0 accent-ink"
                aria-invalid={!!errors.terms}
                aria-describedby={errors.terms ? 'terms-error' : undefined}
              />
              <span>
                Acepto los <Link href="/terminos" className="font-bold underline underline-offset-2">términos y condiciones</Link> y
                la <Link href="/privacidad" className="font-bold underline underline-offset-2">política de tratamiento de datos</Link>.
              </span>
            </label>
            {errors.terms && <p id="terms-error" className="mt-2 text-sm font-semibold text-blood">{errors.terms}</p>}
          </div>

          <button type="submit" className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-ink font-bold text-bone transition hover:bg-blood">
            <Lock size={16} /> Confirmar pedido · {formatCOP(totals.total)}
          </button>
        </form>

        <aside className="hidden rounded-3xl bg-sand/60 p-6 lg:sticky lg:top-28 lg:block" aria-label="Resumen del pedido">
          <h2 className="font-display text-3xl">RESUMEN</h2>
          {summary}
        </aside>
      </div>
    </section>
  )
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-5 font-display text-3xl">{title.toUpperCase()}</h2>
      {children}
    </div>
  )
}

const fieldClass = (error?: string) =>
  `h-12 w-full rounded-xl border-2 bg-white px-4 text-base outline-none transition focus:border-ink ${error ? 'border-blood' : 'border-ink/15'}`

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  name: string
  label: string
  error?: string
}

function Input({ name, label, error, ...rest }: InputProps) {
  const id = `checkout-${name}`
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold">{label}</label>
      <input
        id={id}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={fieldClass(error)}
        {...rest}
      />
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-blood">{error}</p>}
    </div>
  )
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  name: string
  label: string
  error?: string
}

function SelectField({ name, label, error, children, ...rest }: SelectProps) {
  const id = `checkout-${name}`
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold">{label}</label>
      <Select
        id={id}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={fieldClass(error)}
        {...rest}
      >
        {children}
      </Select>
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-blood">{error}</p>}
    </div>
  )
}
