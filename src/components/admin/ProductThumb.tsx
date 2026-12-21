'use client'

import Image from 'next/image'
import ProductArt from '@/components/ProductArt'
import { usePhotoUrl } from '@/lib/admin/photos'
import type { Product } from '@/types'

/** Miniatura de un producto en el panel: su primera foto (también las de IndexedDB) o la ilustración. */
export default function ProductThumb({ product, size = 48 }: { product: Pick<Product, 'images' | 'art' | 'name'>; size?: number }) {
  const first = product.images[0]
  const src = usePhotoUrl(first?.url)
  return (
    <span className="relative block shrink-0 overflow-hidden rounded-lg" style={{ width: size, height: size, backgroundColor: product.art.bg }}>
      {first && src ? (
        <Image src={src} alt={first.alt || product.name} fill sizes={`${size}px`} unoptimized className="object-cover" />
      ) : (
        <ProductArt kind={product.art.kind} color={product.art.color} className="absolute inset-[12%]" />
      )}
    </span>
  )
}
