import { ImageResponse } from 'next/og'

// Ícono para la pantalla de inicio de iPhone. Se reemplaza por el logo real cuando llegue.
export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#111111', color: '#f2ede4', fontSize: 120, fontWeight: 800 }}>
        S<div style={{ width: 22, height: 22, background: '#e3311d', marginLeft: 6, marginTop: 70 }} />
      </div>
    ),
    size,
  )
}
