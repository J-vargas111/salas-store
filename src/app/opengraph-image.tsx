import { ImageResponse } from 'next/og'
import { store } from '@/data/store'

// Imagen para compartir en redes (WhatsApp, Facebook, X). Se cambia por una con el logo y fotos reales
// cuando el cliente los entregue.
export const alt = `${store.name}: ${store.description}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#111111', color: '#f2ede4', padding: 72 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 28, letterSpacing: 6 }}>
          <div style={{ width: 22, height: 22, background: '#e3311d' }} />
          MODA MASCULINA
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 168, fontWeight: 800, lineHeight: 0.9, letterSpacing: -4 }}>SALAS</div>
          <div style={{ fontSize: 168, fontWeight: 800, lineHeight: 0.9, letterSpacing: -4, color: '#e3311d' }}>STORE</div>
        </div>
        <div style={{ fontSize: 30, color: 'rgba(242,237,228,.7)' }}>Ropa · Zapatos · Relojes · Lociones · Accesorios</div>
      </div>
    ),
    size,
  )
}
