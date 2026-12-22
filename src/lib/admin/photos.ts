'use client'

// Fotos del panel de demo en IndexedDB (localStorage queda solo para datos).
// En el producto se guarda la referencia "idb:<id>"; aquí se guarda el archivo.
// En la fase 7 las fotos se suben a Supabase Storage.

import { useEffect, useState } from 'react'
import { StorageFullError } from '@/lib/admin/storage'

const DB_NAME = 'salas-store-admin'
const STORE = 'fotos'
const PREFIX = 'idb:'
export const MAX_SIDE = 800

export const isStoredPhoto = (url: string) => url.startsWith(PREFIX)

let dbPromise: Promise<IDBDatabase> | null = null
function db(): Promise<IDBDatabase> {
  dbPromise ??= new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1)
    req.onupgradeneeded = () => req.result.createObjectStore(STORE)
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
  return dbPromise
}

const isQuota = (e: unknown) => e instanceof DOMException && e.name === 'QuotaExceededError'

function tx<T>(mode: IDBTransactionMode, run: (s: IDBObjectStore) => IDBRequest<T> | void): Promise<T | undefined> {
  return db().then(
    (d) =>
      new Promise<T | undefined>((resolve, reject) => {
        const t = d.transaction(STORE, mode)
        const req = run(t.objectStore(STORE))
        t.oncomplete = () => resolve(req ? req.result : undefined)
        t.onerror = () => reject(isQuota(t.error) ? new StorageFullError() : t.error)
        t.onabort = () => reject(isQuota(t.error) ? new StorageFullError() : t.error)
      }),
  )
}

/** Reduce la imagen a MAX_SIDE px en el lado mayor y la codifica en WebP (o JPEG si el navegador no codifica WebP). */
export async function resizeImage(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  const encode = (type: string) => new Promise<Blob | null>((r) => canvas.toBlob(r, type, 0.82))
  const webp = await encode('image/webp')
  if (webp && webp.type === 'image/webp') return webp
  const jpeg = await encode('image/jpeg')
  if (!jpeg) throw new Error('No se pudo procesar la imagen.')
  return jpeg
}

/** Guarda la foto y devuelve su referencia "idb:<id>". Lanza StorageFullError si no hay espacio. */
export async function storePhoto(blob: Blob): Promise<string> {
  const id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
  await tx('readwrite', (s) => s.put(blob, id))
  return PREFIX + id
}

export async function deletePhotos(urls: string[]) {
  const ids = urls.filter(isStoredPhoto).map((u) => u.slice(PREFIX.length))
  if (ids.length === 0) return
  try {
    await tx('readwrite', (s) => ids.forEach((id) => s.delete(id)))
  } catch {
    // Si no se puede borrar, la foto queda huérfana hasta "Restablecer datos de demo".
  }
}

/** Las fotos más recientes que esto no se limpian: pueden estar en un formulario abierto en otra pestaña. */
const PRUNE_GRACE_MS = 60 * 60 * 1000

/** Momento en que se subió la foto, sacado de su id ("<Date.now() en base 36>-<azar>"). */
const uploadedAt = (id: string) => parseInt(id.split('-')[0], 36)

/**
 * Borra las fotos que no están en `keep` (referencias "idb:<id>") y tienen más de una hora.
 * Lee y borra en una sola transacción, así que una subida de esta pestaña queda detrás de ella.
 * El margen de una hora protege las fotos recién subidas en un formulario sin guardar de otra pestaña.
 */
export async function prunePhotos(keep: string[]) {
  const ids = new Set(keep.filter(isStoredPhoto).map((u) => u.slice(PREFIX.length)))
  const cutoff = Date.now() - PRUNE_GRACE_MS
  try {
    await tx('readwrite', (s) => {
      const req = s.openKeyCursor()
      req.onsuccess = () => {
        const cursor = req.result
        if (!cursor) return
        const id = String(cursor.key)
        const time = uploadedAt(id)
        const recent = Number.isFinite(time) && time > cutoff && time <= Date.now()
        if (!ids.has(id) && !recent) s.delete(cursor.key)
        cursor.continue()
      }
    })
  } catch {
    // Si no se puede limpiar, se intenta de nuevo la próxima vez que cargue el panel.
  }
}

export async function clearPhotos() {
  try {
    await tx('readwrite', (s) => s.clear())
  } catch {
    // Sin IndexedDB no hay fotos que borrar.
  }
}

/** URL mostrable de una imagen: las de IndexedDB se convierten en blob: URL; las demás se devuelven igual. */
export function usePhotoUrl(url: string | undefined) {
  const [objectUrl, setObjectUrl] = useState<{ ref: string; src: string } | null>(null)
  useEffect(() => {
    if (!url || !isStoredPhoto(url)) return
    let revoked = false
    let src = ''
    void tx<Blob>('readonly', (s) => s.get(url.slice(PREFIX.length))).then(
      (blob) => {
        if (revoked || !blob) return
        src = URL.createObjectURL(blob)
        setObjectUrl({ ref: url, src })
      },
      () => {},
    )
    return () => {
      revoked = true
      if (src) URL.revokeObjectURL(src)
    }
  }, [url])
  if (!url) return undefined
  if (!isStoredPhoto(url)) return url
  return objectUrl?.ref === url ? objectUrl.src : undefined
}
