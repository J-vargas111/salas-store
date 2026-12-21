import type { ReactNode } from 'react'

/** Título de cada página del panel (Anton en tamaño mediano) con acciones a la derecha. */
export default function PageHeader({ title, description, actions }: { title: string; description?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-4xl leading-none sm:text-5xl">{title.toUpperCase()}</h1>
        {description && <p className="mt-2 text-[15px] text-smoke">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  )
}
