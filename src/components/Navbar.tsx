'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import Logo from '@/components/Logo'
import Portal from '@/components/Portal'
import SearchOverlay from '@/components/SearchOverlay'
import { useCart } from '@/context/CartContext'
import { useFavorites } from '@/lib/favorites'
import { useModal } from '@/lib/use-modal'
import { useScrollLock } from '@/lib/use-scroll-lock'
import type { Category } from '@/types'

interface Props {
  categories: Category[]
}

export default function Navbar({ categories }: Props) {
  const { count, open } = useCart()
  const { ids: favoriteIds } = useFavorites()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  // "Tienda" (todo el catálogo) va primero; luego las categorías.
  const links = [
    { id: 'tienda', name: 'Tienda', href: '/tienda' },
    ...categories.map((c) => ({ id: c.id, name: c.name, href: `/categoria/${c.slug}` })),
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const menuPanel = useRef<HTMLElement>(null)
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  useModal(menuPanel, menuOpen, closeMenu)
  useScrollLock(menuOpen)

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-bone/90 shadow-[0_1px_0_rgba(0,0,0,.08)] backdrop-blur-md' : 'bg-bone'
      }`}
    >
      <nav className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <button
            className="-ml-2 grid h-11 w-11 place-items-center lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            aria-controls="menu-movil"
          >
            <Menu size={22} />
          </button>
          <Logo />
        </div>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((c) => (
            <li key={c.id}>
              <Link
                href={c.href}
                className="relative py-2 text-[15px] font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-blood after:transition-transform hover:after:scale-x-100"
              >
                {c.name}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/tienda?oferta=1" className="text-[15px] font-bold text-blood">Ofertas</Link>
          </li>
        </ul>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setSearchOpen(true)}
            className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/5"
            aria-label="Buscar"
          >
            <Search size={20} />
          </button>
          <Link
            href="/favoritos"
            className="relative hidden h-11 w-11 place-items-center rounded-full hover:bg-ink/5 sm:grid"
            aria-label={`Favoritos, ${favoriteIds.length} ${favoriteIds.length === 1 ? 'producto' : 'productos'}`}
          >
            <Heart size={20} />
            {favoriteIds.length > 0 && (
              <span className="absolute right-1 top-1 grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[11px] font-bold text-bone">
                {favoriteIds.length}
              </span>
            )}
          </Link>
          <Link href="/cuenta" className="hidden h-11 w-11 place-items-center rounded-full hover:bg-ink/5 sm:grid" aria-label="Mi cuenta">
            <User size={20} />
          </Link>
          <button
            onClick={open}
            className="relative grid h-11 w-11 place-items-center rounded-full hover:bg-ink/5"
            aria-label={`Abrir carrito, ${count} productos`}
          >
            <ShoppingBag size={21} />
            {count > 0 && (
              <span className="absolute right-1 top-1 grid h-5 min-w-5 place-items-center rounded-full bg-blood px-1 text-[11px] font-bold text-white">
                {count}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/*
        El buscador y el menú móvil van en un portal a <body>: el header aplica backdrop-blur al
        hacer scroll y eso crea un containing block que atraparía los paneles fixed dentro del header.
      */}
      {searchOpen && (
        <Portal>
          <SearchOverlay onClose={() => setSearchOpen(false)} />
        </Portal>
      )}

      {/* Menú móvil */}
      <Portal>
        <div
          className={`fixed inset-0 z-50 lg:hidden ${menuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
          inert={!menuOpen}
        >
          <div
            className={`absolute inset-0 bg-ink/50 transition-opacity duration-300 ${menuOpen ? 'opacity-100' : 'opacity-0'}`}
            onClick={closeMenu}
            aria-hidden="true"
          />
          <aside
            id="menu-movil"
            ref={menuPanel}
            role="dialog"
            aria-modal="true"
            aria-label="Menú"
            className={`absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col bg-ink text-bone transition-transform duration-300 ${
              menuOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            <div className="flex h-[72px] items-center justify-between px-5">
              <Logo light />
              <button onClick={() => setMenuOpen(false)} className="grid h-11 w-11 place-items-center" aria-label="Cerrar menú">
                <X size={22} />
              </button>
            </div>
            <ul className="flex-1 overflow-y-auto px-5 pt-4">
              {links.map((c, i) => (
                <li key={c.id} className="border-b border-bone/10">
                  <Link
                    href={c.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex w-full items-baseline justify-between py-4 text-left"
                  >
                    <span className="font-display text-4xl tracking-wide">{c.name.toUpperCase()}</span>
                    <span className="text-xs text-bone/50">0{i + 1}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/tienda?oferta=1" onClick={() => setMenuOpen(false)} className="block py-4 font-display text-4xl tracking-wide text-blood">
                  OFERTAS
                </Link>
              </li>
            </ul>
            <div className="flex gap-3 px-5 pb-4">
              <Link
                href="/favoritos"
                onClick={() => setMenuOpen(false)}
                className="flex flex-1 items-center justify-center gap-2 rounded-full border border-bone/20 py-3 text-sm font-semibold"
              >
                <Heart size={17} /> Favoritos{favoriteIds.length > 0 && ` (${favoriteIds.length})`}
              </Link>
              <Link
                href="/cuenta"
                onClick={() => setMenuOpen(false)}
                className="flex flex-1 items-center justify-center gap-2 rounded-full border border-bone/20 py-3 text-sm font-semibold"
              >
                <User size={17} /> Mi cuenta
              </Link>
            </div>
            <p className="px-5 pb-8 text-sm text-bone/60">Moda masculina · Envíos a todo el país</p>
          </aside>
        </div>
      </Portal>
    </header>
  )
}
