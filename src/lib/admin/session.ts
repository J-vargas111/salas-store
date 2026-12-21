'use client'

// "Sesión" de la demo en sessionStorage. NO es seguridad real: cualquiera puede abrir /admin
// cambiando el navegador. El acceso real llega con Supabase Auth en la fase 7.

import { useSyncExternalStore } from 'react'

const KEY = 'salas-store:admin:sesion'
export const DEMO_EMAIL = 'admin@salasstore.example'
export const DEMO_PASSWORD = 'demo1234'

const listeners = new Set<() => void>()
const read = () => {
  try {
    return sessionStorage.getItem(KEY)
  } catch {
    return null
  }
}
const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

/** Correo de la sesión, o null. `undefined` en el servidor y durante la hidratación. */
export const useAdminSession = () => useSyncExternalStore(subscribe, read, () => undefined)

export function login(email: string, password: string) {
  if (email.trim().toLowerCase() !== DEMO_EMAIL || password !== DEMO_PASSWORD) return false
  try {
    sessionStorage.setItem(KEY, DEMO_EMAIL)
  } catch {
    return false
  }
  listeners.forEach((l) => l())
  return true
}

export function logout() {
  try {
    sessionStorage.removeItem(KEY)
  } catch {
    // Nada que borrar.
  }
  listeners.forEach((l) => l())
}
