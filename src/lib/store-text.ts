import { store } from '@/data/store'
import { formatCOP } from '@/lib/format'

/** "a, b, c" -> "a, b o c" */
const joinOr = (items: string[]) => items.join(', ').replace(/, ([^,]*)$/, ' o $1')

/**
 * Reemplaza los marcadores de los textos por los datos de `store.ts`, para que cada dato
 * (envío gratis, costo de envío, medios de pago, contacto…) se cambie en un solo lugar.
 */
export function fillStoreText(text: string): string {
  const values: Record<string, string> = {
    storeName: store.name,
    legalName: store.legalName,
    nit: store.nit,
    freeShipping: formatCOP(store.freeShippingFrom),
    shippingCost: formatCOP(store.shippingCost),
    deliveryTime: store.deliveryTime,
    returnDays: String(store.returnDays),
    // Minúscula inicial solo en frases comunes ("Tarjeta…", "Contra entrega"); siglas y marcas (PSE, Nequi) se conservan.
    paymentMethods: joinOr(store.paymentMethods.map((m) => (m.label.includes(' ') ? m.label[0].toLowerCase() + m.label.slice(1) : m.label))),
    whatsapp: store.whatsappLabel,
    email: store.email,
    instagram: store.instagram,
    city: store.city,
    schedule: store.schedule.toLowerCase(),
    pickupAddress: store.pickupAddress,
    pickupHours: store.pickupHours.toLowerCase(),
  }
  return text.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match)
}
