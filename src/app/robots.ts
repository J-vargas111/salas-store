import type { MetadataRoute } from 'next'
import { absoluteUrl, INDEXABLE } from '@/lib/seo'

// Con el sitio indexable no se bloquean las páginas privadas: si se bloquearan, Google no podría leer su "noindex".
// Sin NEXT_PUBLIC_INDEXABLE="true" (demo, previews) se bloquea todo.
export default function robots(): MetadataRoute.Robots {
  if (!INDEXABLE) return { rules: { userAgent: '*', disallow: '/' } }
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: absoluteUrl('/sitemap.xml'),
  }
}
