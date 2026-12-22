import type { Metadata } from 'next'
import ContentPage from '@/components/ContentPage'
import { shippingPage } from '@/data/content'
import { pageMetadata } from '@/lib/seo'
import { fillStoreText } from '@/lib/store-text'

export const metadata: Metadata = pageMetadata({
  title: shippingPage.title,
  description: fillStoreText(shippingPage.description),
  path: '/envios',
})

export default function Page() {
  return <ContentPage page={shippingPage} />
}
