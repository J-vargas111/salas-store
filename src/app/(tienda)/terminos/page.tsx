import type { Metadata } from 'next'
import ContentPage from '@/components/ContentPage'
import { termsPage } from '@/data/content'
import { pageMetadata } from '@/lib/seo'
import { fillStoreText } from '@/lib/store-text'

export const metadata: Metadata = pageMetadata({
  title: termsPage.title,
  description: fillStoreText(termsPage.description),
  path: '/terminos',
})

export default function Page() {
  return <ContentPage page={termsPage} />
}
