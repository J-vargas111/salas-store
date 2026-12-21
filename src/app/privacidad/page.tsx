import type { Metadata } from 'next'
import ContentPage from '@/components/ContentPage'
import { privacyPage } from '@/data/content'
import { fillStoreText } from '@/lib/store-text'

export const metadata: Metadata = {
  title: privacyPage.title,
  description: fillStoreText(privacyPage.description),
}

export default function Page() {
  return <ContentPage page={privacyPage} />
}
