import { useEffect, useState } from 'react'
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import Logo from './Logo'
import { categories } from '../data/categories'
import { useCart } from '../context/CartContext'
import type { CategoryId } from '../types'

interface Props {
  onCategory: (id: CategoryId | 'todo') => void
}

export default function Navbar({ onCategory }: Props) {
  const { count, open } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  const go = (id: CategoryId | 'todo') => {
    onCategory(id)
    setMenuOpen(false)
    document.getElementById('productos')?.scrollIntoView({ behavior: 'smooth' })
  }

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
          >
            <Menu size={22} />
          </button>
          <Logo />
        </div>

        <ul className="hidden items-center gap-8 lg:flex">
          {categories.map((c) => (
            <li key={c.id}>
              <button
                onClick={() => go(c.id)}
                className="relative py-2 text-[15px] font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-blood after:transition-transform hover:after:scale-x-100"
              >
                {c.name}
              </button>
            </li>
          ))}
          <li>
            <a href="#ofertas" className="text-[15px] font-bold text-blood">Ofertas</a>
          </li>
        </ul>

        <div className="flex items-center gap-1">
          <button className="hidden h-11 w-11 place-items-center rounded-full hover:bg-ink/5 sm:grid" aria-label="Buscar">
            <Search size={20} />
          </button>
          <button className="hidden h-11 w-11 place-items-center rounded-full hover:bg-ink/5 sm:grid" aria-label="Mi cuenta">
            <User size={20} />
          </button>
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

      {/* Menú móvil */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${menuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!menuOpen}
      >
        <div
          className={`absolute inset-0 bg-ink/50 transition-opacity duration-300 ${menuOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setMenuOpen(false)}
        />
        <aside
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
          <ul className="flex-1 px-5 pt-4">
            {categories.map((c, i) => (
              <li key={c.id} className="border-b border-bone/10">
                <button onClick={() => go(c.id)} className="flex w-full items-baseline justify-between py-4 text-left">
                  <span className="font-display text-4xl tracking-wide">{c.name.toUpperCase()}</span>
                  <span className="text-xs text-bone/50">0{i + 1}</span>
                </button>
              </li>
            ))}
            <li>
              <a href="#ofertas" onClick={() => setMenuOpen(false)} className="block py-4 font-display text-4xl tracking-wide text-blood">
                OFERTAS
              </a>
            </li>
          </ul>
          <p className="px-5 pb-8 text-sm text-bone/60">Moda masculina · Envíos a todo el país</p>
        </aside>
      </div>
    </header>
  )
}
