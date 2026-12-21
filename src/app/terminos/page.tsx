import type { Metadata } from 'next'
import ContentPage from '@/components/ContentPage'
import { termsPage } from '@/data/content'
import { fillStoreText } from '@/lib/store-text'

export const metadata: Metadata = {
  title: termsPage.title,
  description: fillStoreText(termsPage.description),
}

export default function Page() {
  return <ContentPage page={termsPage} />
}
