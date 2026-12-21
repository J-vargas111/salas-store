import type { Metadata } from 'next'
import ContentPage from '@/components/ContentPage'
import { returnsPage } from '@/data/content'
import { pageMetadata } from '@/lib/seo'
import { fillStoreText } from '@/lib/store-text'

export const metadata: Metadata = pageMetadata({
  title: returnsPage.title,
  description: fillStoreText(returnsPage.description),
  path: '/cambios-y-devoluciones',
})

export default function Page() {
  return <ContentPage page={returnsPage} />
}
