'use client'

import { useRef, useState, type ChangeEvent } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, ImagePlus, Trash2 } from 'lucide-react'
import ProductArt from '@/components/ProductArt'
import { deletePhotos, resizeImage, storePhoto, usePhotoUrl } from '@/lib/admin/photos'
import { StorageFullError } from '@/lib/admin/storage'
import type { ProductArtData, ProductImage } from '@/types'

export const MAX_PHOTOS = 5

interface Props {
  images: ProductImage[]
  onChange: (images: ProductImage[]) => void
  /** Fotos que ya tenía el producto guardado (no se borran hasta guardar). */
  originalUrls: string[]
  productName: string
  art?: ProductArtData
}

/** Fotos del producto: subir (se reducen a 800 px y van a IndexedDB), reordenar y quitar. La primera es la principal. */
export default function PhotoManager({ images, onChange, originalUrls, productName, art }: Props) {
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const free = MAX_PHOTOS - images.length

  const upload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = [...(e.target.files ?? [])].filter((f) => f.type.startsWith('image/'))
    e.target.value = ''
    if (files.length === 0) return
    setError('')
    if (files.length > free) setError(`Máximo ${MAX_PHOTOS} fotos por producto: se agregan solo ${free}.`)
    setBusy(true)
    const added: ProductImage[] = []
    try {
      for (const file of files.slice(0, free)) {
        const url = await storePhoto(await resizeImage(file))
        added.push({ id: url.slice(4), url, alt: productName, position: images.length + added.length })
      }
    } catch (err) {
      setError(err instanceof StorageFullError ? err.message : 'No se pudo procesar una de las imágenes. Prueba con otro archivo (JPG, PNG o WebP).')
    } finally {
      setBusy(false)
      if (added.length) onChange([...images, ...added])
    }
  }

  const move = (i: number, dir: -1 | 1) => {
    const next = [...images]
    ;[next[i], next[i + dir]] = [next[i + dir], next[i]]
    onChange(next)
  }

  const remove = (i: number) => {
    const img = images[i]
    // Si la foto se subió en esta edición, se borra ya; las guardadas se borran al guardar el producto.
    if (!originalUrls.includes(img.url)) void deletePhotos([img.url])
    onChange(images.filter((_, j) => j !== i))
  }

  return (
    <div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {images.map((img, i) => (
          <li key={img.url} className="overflow-hidden rounded-xl border border-ink/10 bg-bone">
            <span className="relative block">
              <Photo url={img.url} alt={img.alt || productName} />
              <span className={`absolute left-1.5 top-1.5 rounded-md px-1.5 py-0.5 text-[11px] font-bold ${i === 0 ? 'bg-ink text-bone' : 'bg-white/90 text-ink'}`}>
                {i === 0 ? 'Principal' : i + 1}
              </span>
            </span>
            <div className="flex items-center justify-between p-1">
              <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Mover la foto ${i + 1} antes`} className="grid h-11 w-11 place-items-center rounded-lg hover:bg-white disabled:opacity-30">
                <ChevronLeft size={18} />
              </button>
              <button type="button" onClick={() => remove(i)} aria-label={`Quitar la foto ${i + 1}`} className="grid h-11 w-11 place-items-center rounded-lg text-smoke hover:bg-blood/10 hover:text-blood">
                <Trash2 size={17} />
              </button>
              <button type="button" onClick={() => move(i, 1)} disabled={i === images.length - 1} aria-label={`Mover la foto ${i + 1} después`} className="grid h-11 w-11 place-items-center rounded-lg hover:bg-white disabled:opacity-30">
                <ChevronRight size={18} />
              </button>
            </div>
          </li>
        ))}
        {free > 0 && (
          <li>
            <button
              type="button"
              onClick={() => input.current?.click()}
              disabled={busy}
              className="flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-ink/20 text-sm font-semibold text-smoke transition hover:border-ink hover:text-ink disabled:cursor-wait"
            >
              <ImagePlus size={24} aria-hidden="true" />
              {busy ? 'Procesando…' : 'Agregar fotos'}
            </button>
          </li>
        )}
      </ul>
      <input ref={input} type="file" accept="image/*" multiple onChange={upload} className="sr-only" tabIndex={-1} aria-hidden="true" />
      <p className="mt-3 text-sm text-smoke">
        Hasta {MAX_PHOTOS} fotos; la primera es la principal. Se reducen a 800 px y se guardan en este navegador.
        {images.length === 0 && art && ' Sin fotos, la tienda muestra la ilustración.'}
      </p>
      {images.length === 0 && art && (
        <div className="mt-3 flex h-24 w-24 items-center justify-center rounded-xl" style={{ backgroundColor: art.bg }} aria-hidden="true">
          <ProductArt kind={art.kind} color={art.color} className="h-[76%] w-[76%]" />
        </div>
      )}
      <p role="status" aria-live="polite" className="sr-only">{busy ? 'Procesando fotos…' : ''}</p>
      {error && <p role="alert" className="mt-2 text-sm font-semibold text-blood">{error}</p>}
    </div>
  )
}

function Photo({ url, alt }: { url: string; alt: string }) {
  const src = usePhotoUrl(url)
  return (
    <span className="relative block aspect-square">
      {src ? <Image src={src} alt={alt} fill sizes="200px" unoptimized className="object-cover" /> : <span className="absolute inset-0 animate-pulse bg-ink/5" />}
    </span>
  )
}
