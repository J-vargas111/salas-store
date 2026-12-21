import type { Metadata } from 'next'
import NotFoundContent from '@/components/NotFoundContent'

export const metadata: Metadata = {
  title: 'Página no encontrada',
}

/**
 * 404 de notFound() dentro de la tienda (producto o categoría inexistente).
 * Ya está dentro del layout de (tienda), así que no repite el marco.
 */
export default function NotFound() {
  return <NotFoundContent />
}
