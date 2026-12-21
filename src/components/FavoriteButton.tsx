'use client'

import { Heart } from 'lucide-react'
import { toggleFavorite, useFavorites } from '@/lib/favorites'

interface Props {
  productId: string
  name: string
  size: number
  className?: string
}

/** Corazón de favoritos (tarjeta y página de producto). Guarda en el navegador. */
export default function FavoriteButton({ productId, name, size, className = '' }: Props) {
  const { ids } = useFavorites()
  const liked = ids.includes(productId)
  return (
    <button
      type="button"
      onClick={() => toggleFavorite(productId)}
      className={`grid place-items-center rounded-full text-ink transition hover:scale-110 ${className}`}
      aria-label={liked ? `Quitar ${name} de favoritos` : `Agregar ${name} a favoritos`}
      aria-pressed={liked}
    >
      <Heart size={size} className={liked ? 'fill-blood text-blood' : ''} />
    </button>
  )
}
