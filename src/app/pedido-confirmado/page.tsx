import type { Metadata } from 'next'
import OrderConfirmation from '@/components/OrderConfirmation'

export const metadata: Metadata = {
  title: 'Envía tu pedido',
  robots: { index: false, follow: false },
}

export default function OrderConfirmedPage() {
  return <OrderConfirmation />
}
