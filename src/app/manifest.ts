import type { MetadataRoute } from 'next'
import { store } from '@/data/store'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: store.name,
    short_name: store.name,
    description: store.description,
    lang: 'es-CO',
    start_url: '/',
    display: 'standalone',
    background_color: '#f2ede4',
    theme_color: '#f2ede4',
    icons: [
      { src: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' },
      { src: '/apple-icon', type: 'image/png', sizes: '180x180' },
    ],
  }
}
