'use client'

import { useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useModal } from '@/lib/use-modal'
import { useScrollLock } from '@/lib/use-scroll-lock'

interface Action {
  label: string
  tone?: 'danger' | 'default'
  onClick: () => void
}

interface Props {
  title: string
  children: ReactNode
  onClose: () => void
  actions: Action[]
}

/** Diálogo de confirmación del panel. "Cancelar" siempre está y recibe el foco al abrir. */
export default function ConfirmDialog({ title, children, onClose, actions }: Props) {
  const panel = useRef<HTMLDivElement>(null)
  const titleId = useId()
  useModal(panel, true, onClose)
  useScrollLock(true)
  return createPortal(
    <div className="fixed inset-0 z-[70] grid place-items-center p-4">
      <div className="absolute inset-0 bg-ink/50" onClick={onClose} aria-hidden="true" />
      <div ref={panel} role="alertdialog" aria-modal="true" aria-labelledby={titleId} className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <h2 id={titleId} className="text-lg font-extrabold">{title}</h2>
        <div className="mt-2 text-[15px] text-smoke">{children}</div>
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button type="button" data-autofocus onClick={onClose} className="h-11 rounded-full border-2 border-ink/15 px-5 font-bold transition hover:border-ink">
            Cancelar
          </button>
          {actions.map((a) => (
            <button
              key={a.label}
              type="button"
              onClick={a.onClick}
              className={`h-11 rounded-full px-5 font-bold transition ${a.tone === 'danger' ? 'bg-blood text-white hover:brightness-95' : 'bg-ink text-bone hover:bg-ink/85'}`}
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  )
}
