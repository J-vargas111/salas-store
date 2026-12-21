import type { NextConfig } from 'next'

/**
 * Dominio público del sitio (para links absolutos, ej. el link del producto en WhatsApp).
 * 1. NEXT_PUBLIC_SITE_URL, si está configurada (dominio propio del cliente).
 * 2. VERCEL_PROJECT_PRODUCTION_URL, que Vercel define en cada build (ej. salas-store.vercel.app).
 * 3. Dominio de ejemplo.
 * Se calcula al compilar y se expone como SITE_URL, para que el servidor y el navegador
 * usen exactamente el mismo valor (VERCEL_PROJECT_PRODUCTION_URL no llega al navegador).
 */
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '') ||
  'https://salasstore.example'
).replace(/\/$/, '')

const nextConfig: NextConfig = {
  env: { SITE_URL: siteUrl },
}

export default nextConfig
