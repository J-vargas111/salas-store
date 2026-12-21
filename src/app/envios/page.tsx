import type { Metadata } from 'next'
import ContentPage from '@/components/ContentPage'
import { shippingPage } from '@/data/content'
import { fillStoreText } from '@/lib/store-text'

export const metadata: Metadata = {
  title: shippingPage.title,
  description: fillStoreText(shippingPage.description),
}

export default function Page() {
  return <ContentPage page={shippingPage} />
}
