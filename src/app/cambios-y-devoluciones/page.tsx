import type { Metadata } from 'next'
import ContentPage from '@/components/ContentPage'
import { returnsPage } from '@/data/content'
import { fillStoreText } from '@/lib/store-text'

export const metadata: Metadata = {
  title: returnsPage.title,
  description: fillStoreText(returnsPage.description),
}

export default function Page() {
  return <ContentPage page={returnsPage} />
}
