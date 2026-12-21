import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/lib/seo'

// No se bloquean las páginas privadas: si se bloquearan, Google no podría leer su "noindex".
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: absoluteUrl('/sitemap.xml'),
  }
}
