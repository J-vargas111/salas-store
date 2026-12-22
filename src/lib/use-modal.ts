'use client'

import { useEffect, useRef, type RefObject } from 'react'

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])'

/**
 * Comportamiento común de los paneles modales (carrito, menú, buscador, bottom sheet):
 * - cierra con Escape,
 * - al abrir pone el foco dentro del panel (en `[data-autofocus]` si existe, o en el primer elemento enfocable),
 * - mantiene el foco dentro del panel con Tab,
 * - al cerrar devuelve el foco al elemento que lo tenía antes (normalmente el botón que lo abrió),
 *
 * Todos los focus() usan preventScroll para no mover la página. El bloqueo del scroll lo hace
 * cada panel con useScrollLock.
 */
export function useModal(panel: RefObject<HTMLElement | null>, open: boolean, onClose: () => void) {
  const closeRef = useRef(onClose)
  useEffect(() => {
    closeRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    const el = panel.current
    const focusables = () => (el ? [...el.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((n) => n.offsetParent !== null) : [])
    const initial = el?.querySelector<HTMLElement>('[data-autofocus]') ?? focusables()[0]
    initial?.focus({ preventScroll: true })

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        closeRef.current()
        return
      }
      if (e.key !== 'Tab') return
      const list = focusables()
      if (list.length === 0) return
      const first = list[0]
      const last = list[list.length - 1]
      if (e.shiftKey && (document.activeElement === first || !el?.contains(document.activeElement))) {
        e.preventDefault()
        last.focus({ preventScroll: true })
      } else if (!e.shiftKey && (document.activeElement === last || !el?.contains(document.activeElement))) {
        e.preventDefault()
        first.focus({ preventScroll: true })
      }
    }
    document.addEventListener('keydown', onKey)

    return () => {
      document.removeEventListener('keydown', onKey)
      // Si el elemento anterior sigue en la página, se le devuelve el foco.
      if (previous?.isConnected) previous.focus({ preventScroll: true })
    }
  }, [open, panel])
}
