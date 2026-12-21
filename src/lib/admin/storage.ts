'use client'

// Almacenamiento del panel de demo en localStorage, leído con useSyncExternalStore
// (vacío en el servidor y durante la hidratación; luego lo guardado). Solo datos: las fotos van en IndexedDB.

import { useSyncExternalStore } from 'react'

/** El navegador no dejó guardar porque se llenó el espacio. */
export class StorageFullError extends Error {
  constructor() {
    super('Se llenó el espacio de este navegador. Borra fotos o restablece los datos de demo.')
    this.name = 'StorageFullError'
  }
}

const isQuotaError = (e: unknown) =>
  e instanceof DOMException && (e.name === 'QuotaExceededError' || e.name === 'NS_ERROR_DOM_QUOTA_REACHED')

const noopSubscribe = () => () => {}

/** true cuando ya se puede leer el navegador (después de hidratar). */
export const useHydrated = () => useSyncExternalStore(noopSubscribe, () => true, () => false)

export interface LocalStore<T> {
  read: () => T | null
  /** Guarda (o borra con null). Lanza StorageFullError si no hay espacio. */
  write: (value: T | null) => void
  useValue: () => T | null
}

/**
 * Valor guardado en localStorage bajo `key`. `parse` valida lo leído (null si no sirve),
 * para que un dato viejo o corrupto no rompa el panel.
 */
export function createLocalStore<T>(key: string, parse: (data: unknown) => T | null): LocalStore<T> {
  const listeners = new Set<() => void>()
  let cachedRaw: string | null | undefined
  let cached: T | null = null

  const read = () => {
    let raw: string | null = null
    try {
      raw = localStorage.getItem(key)
    } catch {
      raw = null
    }
    if (raw !== cachedRaw) {
      cachedRaw = raw
      try {
        cached = raw ? parse(JSON.parse(raw)) : null
      } catch {
        cached = null
      }
    }
    return cached
  }

  const write = (value: T | null) => {
    try {
      if (value === null) localStorage.removeItem(key)
      else localStorage.setItem(key, JSON.stringify(value))
    } catch (e) {
      if (isQuotaError(e)) throw new StorageFullError()
      throw e
    }
    listeners.forEach((l) => l())
  }

  const subscribe = (onChange: () => void) => {
    listeners.add(onChange)
    const onStorage = (e: StorageEvent) => (e.key === key || e.key === null) && onChange()
    window.addEventListener('storage', onStorage)
    return () => {
      listeners.delete(onChange)
      window.removeEventListener('storage', onStorage)
    }
  }

  return { read, write, useValue: () => useSyncExternalStore(subscribe, read, () => null) }
}
