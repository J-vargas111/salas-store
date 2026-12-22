'use client'

import { useEffect } from 'react'

// Bloqueo de scroll compartido: si se abren paneles uno sobre otro (por ejemplo un diálogo
// encima del menú), solo el primero guarda el estado y solo el último en cerrarse lo restaura.
let locks = 0
let saved: { y: number; htmlOverflow: string; bodyOverflow: string; paddingRight: string } | null = null

function lock() {
  if (locks++ > 0) return
  const html = document.documentElement
  const body = document.body
  // Ancho de la barra de scroll (0 en móvil): se compensa para que la página no salte de lado.
  const scrollbar = window.innerWidth - html.clientWidth
  saved = { y: window.scrollY, htmlOverflow: html.style.overflow, bodyOverflow: body.style.overflow, paddingRight: body.style.paddingRight }
  html.style.overflow = 'hidden'
  body.style.overflow = 'hidden'
  if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`
  // overflow: hidden no mueve la página, pero por si el navegador la ajusta, se vuelve a la posición guardada.
  if (window.scrollY !== saved.y) window.scrollTo({ top: saved.y, behavior: 'instant' })
}

function unlock() {
  if (--locks > 0 || !saved) return
  const html = document.documentElement
  const body = document.body
  html.style.overflow = saved.htmlOverflow
  body.style.overflow = saved.bodyOverflow
  body.style.paddingRight = saved.paddingRight
  // behavior 'instant': el html tiene scroll-behavior: smooth y la restauración no debe animarse.
  if (window.scrollY !== saved.y) window.scrollTo({ top: saved.y, behavior: 'instant' })
  saved = null
}

/**
 * Bloquea el scroll de la página mientras `open` es true, sin moverla: guarda window.scrollY al
 * abrir y restaura la posición exacta al cerrar. Se usa en el menú, el buscador, el carrito,
 * el BottomSheet y los paneles del admin.
 */
export function useScrollLock(open: boolean) {
  useEffect(() => {
    if (!open) return
    lock()
    return unlock
  }, [open])
}
