'use client'

// Favoritos guardados en localStorage (solo ids de producto). Se leen con useSyncExternalStore,
// igual que el carrito: vacíos en el servidor y durante la hidratación, y luego lo guardado.

import { useSyncExternalStore } from 'react'

const STORAGE_KEY = 'salas-store:favoritos:v1'
const EMPTY: string[] = []
const listeners = new Set<() => void>()
let memoryRaw: string | null = null
let cachedRaw: string | null | undefined
let cachedIds: string[] = EMPTY

const readRaw = () => {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return memoryRaw
  }
}

const readIds = () => {
  const raw = readRaw()
  if (raw !== cachedRaw) {
    cachedRaw = raw
    try {
      const data: unknown = raw ? JSON.parse(raw) : []
      cachedIds = Array.isArray(data) ? [...new Set(data.filter((v): v is string => typeof v === 'string'))] : EMPTY
    } catch {
      cachedIds = EMPTY
    }
  }
  return cachedIds
}

const subscribe = (onChange: () => void) => {
  listeners.add(onChange)
  const onStorage = (e: StorageEvent) => e.key === STORAGE_KEY && onChange()
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(onChange)
    window.removeEventListener('storage', onStorage)
  }
}

const noopSubscribe = () => () => {}

export function toggleFavorite(productId: string) {
  const ids = readIds()
  const next = ids.includes(productId) ? ids.filter((id) => id !== productId) : [...ids, productId]
  memoryRaw = JSON.stringify(next)
  try {
    localStorage.setItem(STORAGE_KEY, memoryRaw)
  } catch {
    // Sigue funcionando en memoria.
  }
  listeners.forEach((l) => l())
}

/** Ids de los productos favoritos y si ya se leyeron del navegador. */
export function useFavorites() {
  const ids = useSyncExternalStore(subscribe, readIds, () => EMPTY)
  const ready = useSyncExternalStore(noopSubscribe, () => true, () => false)
  return { ids, ready }
}
