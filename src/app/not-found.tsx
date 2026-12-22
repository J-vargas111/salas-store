import type { Metadata } from 'next'
import StoreShell from '@/components/StoreShell'
import NotFoundContent from '@/components/NotFoundContent'

export const metadata: Metadata = {
  title: 'Página no encontrada',
}

/** 404 de URLs que no existen: no recibe el layout de (tienda), así que pone el marco a mano. */
export default function NotFound() {
  return (
    <StoreShell>
      <NotFoundContent />
    </StoreShell>
  )
}
