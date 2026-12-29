'use client'

import { useState, useEffect, useRef, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import {
  ShoppingBag,
  User,
  Search,
  Menu,
  LogOut,
  X,
  Heart,
} from 'lucide-react'
import { useCartStore } from '@store/cartStore'
import { useAuthStore } from '@store/authStore'
import { useAuthDrawerStore } from '@store/authDrawerStore'
import { useWishlistStore } from '@store/wishlistStore'
import { ENABLE_VIRTUAL_TRY_ON } from '@/config/features'
import { PRODUCTS } from '@/data/products'
import { ProductPrice } from '@components/shared/ProductPrice'

interface HeaderProps {
  onOpenSidebar?: () => void
}

export function Header({ onOpenSidebar }: HeaderProps) {
  const pathname = usePathname()
  const router = useRouter()
  const itemCount = useCartStore((s) => s.itemCount)
  const wishlistCount = useWishlistStore((s) => s.ids.length)
  const { user, logout } = useAuthStore()
  const openAuthLogin = useAuthDrawerStore((s) => s.openLogin)
  const authDrawerOpen = useAuthDrawerStore((s) => s.isOpen)

  const [mounted, setMounted] = useState(false)
  const [visible, setVisible] = useState(true)
  const [elevated, setElevated] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [searchFocused, setSearchFocused] = useState(false)

  const lastScrollY = useRef(0)
  const ticking = useRef(false)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const searchContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Encabezado inteligente: oculta al bajar, reaparece al subir, siempre visible arriba
  useEffect(() => {
    const handleScroll = () => {
      if (ticking.current) return
      ticking.current = true

      window.requestAnimationFrame(() => {
        const currentY = window.scrollY
        const delta = currentY - lastScrollY.current

        setElevated(currentY > 12)

        if (currentY <= 80) {
          setVisible(true)
        } else if (delta > 8 && !searchFocused && !userMenuOpen) {
          setVisible(false)
        } else if (delta < -6) {
          setVisible(true)
        }

        lastScrollY.current = currentY
        ticking.current = false
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [searchFocused, userMenuOpen])

  // Cerrar dropdowns con Escape o clic fuera
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setUserMenuOpen(false)
        setSearchFocused(false)
        setSearchOpen(false)
      }
    }
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false)
      }
    }
    window.addEventListener('keydown', handleKey)
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const navLinks = useMemo(
    () => [
      { label: 'Inicio', href: '/' },
      { label: 'Catálogo', href: '/catalogo' },
      { label: 'Nosotros', href: '/nosotros' },
      ...(ENABLE_VIRTUAL_TRY_ON
        ? [{ label: 'Probador', href: '/probador' }]
        : []),
      { label: 'Contacto', href: '/contacto' },
    ],
    [],
  )

  // Resultados de búsqueda estrictamente limitados a las 5 prendas oficiales
  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return PRODUCTS.filter((p) => {
      const text = [
        p.name,
        p.sku,
        p.category,
        p.material,
        p.subtitle,
        p.shortDescription,
        ...(p.colorOptions?.map((c) => c.name) ?? []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      return text.includes(q)
    })
  }, [query])

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = query.trim()
    setSearchFocused(false)
    setSearchOpen(false)
    router.push(
      trimmed
        ? `/catalogo?search=${encodeURIComponent(trimmed)}`
        : '/catalogo',
    )
  }

  const handleLogout = () => {
    logout()
    setUserMenuOpen(false)
    if (pathname.startsWith('/cuenta') || pathname.startsWith('/admin')) {
      router.push('/')
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-andean-black/95 backdrop-blur-md border-b border-white/10 transition-transform duration-300 ease-out will-change-transform ${
        visible ? 'translate-y-0' : '-translate-y-full'
      } ${elevated ? 'shadow-xl shadow-black/25' : ''}`}
    >
      <div className="container-aramayus h-[68px] flex items-center justify-between gap-2 sm:gap-5">
        {/* Izquierda: botón Sidebar + Logo oficial */}
        <div className="flex items-center gap-1.5 xs:gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenSidebar}
            aria-label="Abrir menú lateral y categorías"
            className="w-9 xs:w-10 h-10 -ml-1.5 xs:-ml-2 flex items-center justify-center rounded-sm text-wool-cream/80 hover:text-inca-gold hover:bg-white/5 transition-colors shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link
            href="/"
            className="font-heading font-semibold text-base xs:text-xl sm:text-2xl text-inca-gold tracking-[0.03em] xs:tracking-[0.04em] leading-none flex flex-col focus-visible:outline-inca-gold shrink-0"
            aria-label="Aramayus Art — Ir al inicio"
          >
            <span>Aramayus</span>
            <span className="text-wool-cream/90 text-[8px] xs:text-[9px] tracking-[0.16em] xs:tracking-[0.26em] font-sans font-light uppercase mt-1">
              Art Textil Andino
            </span>
          </Link>
        </div>

        {/* Centro: Navegación semántica desktop */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-7"
        >
          {navLinks.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-xs tracking-[0.16em] uppercase transition-colors ${
                  isActive
                    ? 'text-inca-gold font-semibold'
                    : 'text-wool-cream/85 font-medium hover:text-inca-gold'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute left-0 right-0 -bottom-1 h-[2px] bg-inca-gold"
                    aria-hidden="true"
                  />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Derecha: Buscador + Favoritos + Cuenta + Carrito */}
        <div className="flex items-center gap-0.5 xs:gap-1.5 sm:gap-3 shrink-0">
          {/* Buscador inline en desktop */}
          <div ref={searchContainerRef} className="relative hidden md:block">
            <form onSubmit={handleSearchSubmit} role="search" aria-label="Buscar prendas">
              <div className="relative flex items-center">
                <Search
                  className="w-4 h-4 text-wool-cream/55 absolute left-3 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar chompa, ruana, alpaca..."
                  aria-label="Buscar prendas en el catálogo"
                  className="w-48 xl:w-64 pl-9 pr-8 py-2 text-xs bg-white/10 border border-white/15 rounded-sm text-wool-cream placeholder:text-wool-cream/45 focus:outline-none focus:border-inca-gold focus:bg-white/15 transition-all"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Limpiar búsqueda"
                    className="absolute right-2.5 text-wool-cream/60 hover:text-wool-cream"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </form>

            {/* Resultados instantáneos (solo 5 prendas oficiales) */}
            {searchFocused && query.trim().length > 0 && (
              <div
                role="listbox"
                aria-label="Resultados de búsqueda"
                className="absolute right-0 mt-2 w-80 bg-white border border-warm-stone rounded-sm shadow-2xl overflow-hidden z-50 text-andean-black"
              >
                {searchResults.length > 0 ? (
                  <>
                    <div className="divide-y divide-warm-stone/60 max-h-80 overflow-y-auto">
                      {searchResults.map((product) => (
                        <Link
                          key={product.id}
                          href={`/producto/${product.id}`}
                          onClick={() => {
                            setSearchFocused(false)
                            setQuery('')
                          }}
                          className="flex items-center gap-3 p-3 hover:bg-wool-cream/60 transition-colors"
                        >
                          <div className="relative w-12 h-14 rounded-sm overflow-hidden bg-wool-cream flex-shrink-0">
                            <Image
                              src={product.images[0]}
                              alt={product.name}
                              fill
                              sizes="48px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[10px] uppercase tracking-wider text-inca-gold-dark font-semibold">
                              {product.category} · {product.sku}
                            </p>
                            <p className="text-sm font-medium text-andean-black truncate">
                              {product.name}
                            </p>
                            <ProductPrice product={product} size="xs" showBadge />
                          </div>
                        </Link>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={handleSearchSubmit}
                      className="w-full py-2.5 text-xs font-semibold uppercase tracking-wider bg-wool-cream text-andean-black hover:bg-inca-gold transition-colors border-t border-warm-stone"
                    >
                      Ver en catálogo ({searchResults.length})
                    </button>
                  </>
                ) : (
                  <p className="p-4 text-xs text-stone-500 text-center">
                    No se encontraron prendas para &ldquo;{query}&rdquo;.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Botón buscar móvil */}
          <button
            type="button"
            onClick={() => {
              setSearchOpen((prev) => !prev)
              setTimeout(() => searchInputRef.current?.focus(), 60)
            }}
            aria-label="Abrir buscador"
            aria-expanded={searchOpen}
            className="md:hidden w-8 xs:w-10 h-10 flex items-center justify-center rounded-sm text-wool-cream/80 hover:text-inca-gold transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Favoritos (oculto <390px para evitar solapamiento con el logo; accesible desde el Sidebar) */}
          <Link
            href="/catalogo?favoritos=true"
            aria-label={`Favoritos${mounted && wishlistCount > 0 ? `, ${wishlistCount} guardados` : ''}`}
            className="relative hidden xs:flex w-10 h-10 items-center justify-center rounded-sm text-wool-cream/80 hover:text-inca-gold transition-colors"
          >
            <Heart className="w-5 h-5" />
            {mounted && wishlistCount > 0 && (
              <span className="absolute top-1 right-1 bg-inca-gold text-andean-black text-[10px] min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center font-bold">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cuenta */}
          <div className="relative">
            <button
              type="button"
              onClick={(e) => {
                if (user) {
                  setUserMenuOpen((prev) => !prev)
                } else {
                  setSearchFocused(false)
                  setSearchOpen(false)
                  openAuthLogin({ triggerElement: e.currentTarget })
                }
              }}
              aria-label={user ? 'Menú de cuenta de usuario' : 'Iniciar sesión o crear cuenta'}
              aria-expanded={user ? userMenuOpen : authDrawerOpen}
              aria-haspopup="dialog"
              data-testid="header-account-button"
              className="w-8 xs:w-10 h-10 flex items-center justify-center rounded-sm text-wool-cream/80 hover:text-inca-gold transition-colors"
            >
              <User className="w-5 h-5" />
            </button>

            {user && userMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setUserMenuOpen(false)}
                  aria-hidden="true"
                />
                <div className="absolute right-0 top-12 w-52 bg-white border border-warm-stone rounded-sm shadow-xl z-50 py-1.5 text-andean-black">
                  <div className="px-3.5 py-2.5 border-b border-warm-stone/70">
                    <div className="text-xs font-semibold truncate">{user.name}</div>
                    <div className="text-[11px] text-stone-500 truncate">{user.email}</div>
                  </div>
                  {user.role === 'admin' && (
                    <Link
                      href="/admin/dashboard"
                      onClick={() => setUserMenuOpen(false)}
                      className="block px-3.5 py-2 text-xs text-stone-700 hover:bg-wool-cream hover:text-inca-gold-dark transition-colors"
                    >
                      Panel Admin
                    </Link>
                  )}
                  <Link
                    href="/cuenta/perfil"
                    onClick={() => setUserMenuOpen(false)}
                    className="block px-3.5 py-2 text-xs text-stone-700 hover:bg-wool-cream hover:text-inca-gold-dark transition-colors"
                  >
                    Mi Perfil
                  </Link>
                  <Link
                    href="/cuenta/pedidos"
                    onClick={() => setUserMenuOpen(false)}
                    className="block px-3.5 py-2 text-xs text-stone-700 hover:bg-wool-cream hover:text-inca-gold-dark transition-colors"
                  >
                    Mis Pedidos
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full text-left px-3.5 py-2 text-xs text-wiphala-red hover:bg-red-50 transition-colors flex items-center gap-2 border-t border-warm-stone/70 mt-1"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Cerrar sesión
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Carrito */}
          <Link
            href="/carrito"
            aria-label={`Carrito de compras${mounted ? `, ${itemCount} artículos` : ''}`}
            className="relative w-8 xs:w-10 h-10 flex items-center justify-center rounded-sm text-wool-cream hover:text-inca-gold transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            {mounted && itemCount > 0 && (
              <span className="absolute top-1 right-1 bg-wiphala-red text-white text-[10px] min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center font-bold">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Buscador desplegable en móvil */}
      {searchOpen && (
        <div className="md:hidden border-t border-white/10 bg-andean-black px-4 py-3">
          <form onSubmit={handleSearchSubmit} role="search" className="flex gap-2">
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar chompa, ruana, gorra..."
              aria-label="Buscar prendas"
              className="flex-1 px-3.5 py-2.5 text-sm bg-white/10 border border-white/20 rounded-sm text-wool-cream placeholder:text-wool-cream/45 focus:outline-none focus:border-inca-gold"
            />
            <button type="submit" className="btn-primary px-4 py-2">
              Buscar
            </button>
          </form>
          {query.trim().length > 0 && (
            <div className="mt-2 bg-white rounded-sm divide-y divide-warm-stone/60 overflow-hidden text-andean-black shadow-lg">
              {searchResults.length > 0 ? (
                searchResults.map((p) => (
                  <Link
                    key={p.id}
                    href={`/producto/${p.id}`}
                    onClick={() => {
                      setSearchOpen(false)
                      setQuery('')
                    }}
                    className="flex items-center gap-3 p-2.5 hover:bg-wool-cream"
                  >
                    <div className="relative w-10 h-12 rounded-sm overflow-hidden flex-shrink-0 bg-wool-cream">
                      <Image src={p.images[0]} alt={p.name} fill sizes="40px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold truncate">{p.name}</p>
                      <ProductPrice product={p} size="xs" showBadge />
                    </div>
                  </Link>
                ))
              ) : (
                <p className="p-3 text-xs text-stone-500">Sin coincidencias.</p>
              )}
            </div>
          )}
        </div>
      )}
    </header>
  )
}
