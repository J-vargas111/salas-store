'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Boxes, ClipboardList, LayoutDashboard, LogOut, Menu, RotateCcw, Shirt, X, type LucideIcon } from 'lucide-react'
import ConfirmDialog from '@/components/admin/ConfirmDialog'
import Logo from '@/components/Logo'
import { pruneOrphanPhotos } from '@/lib/admin/products'
import { resetDemoData } from '@/lib/admin/reset'
import { logout, useAdminSession } from '@/lib/admin/session'
import { useModal } from '@/lib/use-modal'
import { useScrollLock } from '@/lib/use-scroll-lock'

const NAV: { href: string; label: string; icon: LucideIcon }[] = [
  { href: '/admin', label: 'Resumen', icon: LayoutDashboard },
  { href: '/admin/productos', label: 'Productos', icon: Shirt },
  { href: '/admin/inventario', label: 'Inventario', icon: Boxes },
  { href: '/admin/pedidos', label: 'Pedidos', icon: ClipboardList },
]

const isActive = (pathname: string, href: string) => (href === '/admin' ? pathname === '/admin' : pathname.startsWith(href))

/** Marco del panel: barra lateral (escritorio) o barra superior con menú (móvil), aviso de demo y protección de la "sesión". */
export default function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const session = useAdminSession()
  const onLogin = pathname === '/admin/login'
  const [menuOpen, setMenuOpen] = useState(false)
  const [confirmReset, setConfirmReset] = useState(false)
  const [resetDone, setResetDone] = useState(false)
  const menuPanel = useRef<HTMLElement>(null)
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  useModal(menuPanel, menuOpen, closeMenu)
  useScrollLock(menuOpen)

  // Sin sesión, todo /admin lleva al login (y con sesión, el login lleva al resumen).
  useEffect(() => {
    if (session === undefined) return
    if (!session && !onLogin) router.replace(`/admin/login?volver=${encodeURIComponent(pathname)}`)
  }, [session, onLogin, pathname, router])

  // Al cargar el panel con sesión, limpia las fotos que quedaron sin producto.
  useEffect(() => {
    if (session) pruneOrphanPhotos()
  }, [session])

  if (onLogin) return <main id="contenido" tabIndex={-1} className="min-h-dvh bg-bone outline-none">{children}</main>

  if (!session) {
    return <p className="grid min-h-dvh place-items-center bg-bone text-smoke" role="status">Cargando…</p>
  }

  const reset = async () => {
    await resetDemoData()
    setConfirmReset(false)
    setResetDone(true)
    router.refresh()
  }

  const nav = (onNavigate?: () => void) => (
    <nav aria-label="Panel">
      <ul className="space-y-1">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href)
          return (
            <li key={href}>
              <Link
                href={href}
                onClick={onNavigate}
                aria-current={active ? 'page' : undefined}
                className={`flex h-11 items-center gap-3 rounded-xl px-3 text-[15px] font-semibold transition ${
                  active ? 'bg-bone text-ink' : 'text-bone/75 hover:bg-bone/10 hover:text-bone'
                }`}
              >
                <Icon size={18} aria-hidden="true" /> {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )

  const footer = (
    <div className="space-y-1 border-t border-bone/10 pt-4">
      <p className="truncate px-3 pb-2 text-xs text-bone/50">{session}</p>
      <button
        type="button"
        onClick={() => {
          setMenuOpen(false)
          setConfirmReset(true)
        }}
        className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-semibold text-bone/75 transition hover:bg-bone/10 hover:text-bone"
      >
        <RotateCcw size={17} aria-hidden="true" /> Restablecer datos de demo
      </button>
      <button
        type="button"
        onClick={() => logout()}
        className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-semibold text-bone/75 transition hover:bg-bone/10 hover:text-bone"
      >
        <LogOut size={17} aria-hidden="true" /> Cerrar sesión
      </button>
      <Link href="/" className="flex h-11 items-center px-3 text-sm text-bone/50 transition hover:text-bone">Ver la tienda →</Link>
    </div>
  )

  return (
    <div className="min-h-dvh bg-bone lg:grid lg:grid-cols-[248px_1fr]">
      {/* Barra lateral (escritorio) */}
      <aside className="sticky top-0 hidden h-dvh flex-col justify-between bg-ink p-4 text-bone lg:flex">
        <div>
          <div className="mb-8 flex items-center gap-2 px-3 pt-2">
            <Logo light />
            <span className="rounded-md bg-bone/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-bone/70">Admin</span>
          </div>
          {nav()}
        </div>
        {footer}
      </aside>

      {/* Barra superior (móvil) */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between bg-ink px-4 text-bone lg:hidden">
        <div className="flex items-center gap-2">
          <Logo light />
          <span className="rounded-md bg-bone/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-bone/70">Admin</span>
        </div>
        <button type="button" onClick={() => setMenuOpen(true)} aria-label="Abrir menú del panel" aria-expanded={menuOpen} className="grid h-11 w-11 place-items-center rounded-full">
          <Menu size={22} />
        </button>
      </header>
      <div className={`fixed inset-0 z-50 lg:hidden ${menuOpen ? '' : 'pointer-events-none'}`} inert={!menuOpen}>
        <div className={`absolute inset-0 bg-ink/50 transition-opacity ${menuOpen ? 'opacity-100' : 'opacity-0'}`} onClick={closeMenu} aria-hidden="true" />
        <aside
          ref={menuPanel}
          role="dialog"
          aria-modal="true"
          aria-label="Menú del panel"
          className={`absolute inset-y-0 right-0 flex w-[82%] max-w-xs flex-col justify-between bg-ink p-4 text-bone transition-transform ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div>
            <div className="mb-6 flex justify-end">
              <button type="button" onClick={closeMenu} aria-label="Cerrar menú del panel" className="grid h-11 w-11 place-items-center rounded-full">
                <X size={22} />
              </button>
            </div>
            {nav(closeMenu)}
          </div>
          {footer}
        </aside>
      </div>

      <div className="min-w-0">
        <p className="border-b border-ink/10 bg-sand/70 px-4 py-2.5 text-center text-xs sm:px-8 sm:text-sm">
          <b>Demo del panel:</b> el acceso no es seguro (llega con la fase 7) y los cambios solo se guardan en este navegador. La tienda no los muestra.
        </p>
        {resetDone && (
          <p role="status" className="border-b border-ink/10 bg-white px-4 py-2.5 text-center text-sm font-semibold sm:px-8">
            Datos de demo restablecidos.{' '}
            <button type="button" className="underline underline-offset-2" onClick={() => setResetDone(false)}>Cerrar</button>
          </p>
        )}
        <main id="contenido" tabIndex={-1} className="mx-auto max-w-[1200px] px-4 pb-20 pt-8 outline-none sm:px-8 lg:pt-10">
          {children}
        </main>
      </div>

      {confirmReset && (
        <ConfirmDialog
          title="¿Restablecer los datos de demo?"
          onClose={() => setConfirmReset(false)}
          actions={[{ label: 'Restablecer', tone: 'danger', onClick: reset }]}
        >
          Se borran los productos editados o creados, sus fotos, los pedidos guardados (también los que llegaron del checkout) y los cambios de estado. El panel vuelve a los datos de ejemplo.
        </ConfirmDialog>
      )}
    </div>
  )
}
