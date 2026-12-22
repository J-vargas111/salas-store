'use client'

import { useSyncExternalStore, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

const subscribe = () => () => {}

/**
 * Pinta sus hijos directamente en <body>. Sirve para paneles `position: fixed` que viven dentro de
 * un contenedor con `backdrop-filter`, `transform` o `filter` (como el header con blur al hacer
 * scroll): esas propiedades crean un containing block y el panel quedaría atrapado dentro.
 * En el servidor y durante la hidratación no pinta nada; aparece justo después en el cliente.
 */
export default function Portal({ children }: { children: ReactNode }) {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false)
  return mounted ? createPortal(children, document.body) : null
}
