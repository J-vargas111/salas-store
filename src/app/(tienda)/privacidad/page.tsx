import type { Metadata } from 'next'
import ContentPage from '@/components/ContentPage'
import { privacyPage } from '@/data/content'
import { pageMetadata } from '@/lib/seo'
import { fillStoreText } from '@/lib/store-text'

export const metadata: Metadata = pageMetadata({
  title: privacyPage.title,
  description: fillStoreText(privacyPage.description),
  path: '/privacidad',
})

export default function Page() {
  return <ContentPage page={privacyPage} />
}
