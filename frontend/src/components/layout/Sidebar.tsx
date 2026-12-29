'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  X,
  Home,
  ShoppingBag,
  Layers,
  Users,
  Mail,
  Heart,
  ChevronRight,
  LogOut,
  User,
  Sparkles,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react'
import { ENABLE_VIRTUAL_TRY_ON } from '@/config/features'
import {
  PRODUCTS,
  CATALOG_CATEGORIES,
  CATALOG_MATERIALS,
} from '@/data/products'
import { useAuthStore } from '@store/authStore'
import { useAuthDrawerStore } from '@store/authDrawerStore'
import { useWishlistStore } from '@store/wishlistStore'

interface SidebarProps {
  open: boolean
  onClose: () => void
  /** Opcional: modo fijo colapsable en desktop cuando se monta dentro de un layout lateral */
  variant?: 'drawer' | 'collapsible'
  collapsed?: boolean
  onToggleCollapse?: () => void
}

export function Sidebar({
  open,
  onClose,
  variant = 'drawer',
  collapsed = false,
  onToggleCollapse,
}: SidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const { user, logout } = useAuthStore()
  const openAuthLogin = useAuthDrawerStore((s) => s.openLogin)
  const wishlistCount = useWishlistStore((s) => s.ids.length)

  const navItems = [
    { label: 'Inicio', href: '/', icon: Home },
    { label: 'Catálogo completo', href: '/catalogo', icon: Layers },
    { label: 'Nosotros', href: '/nosotros', icon: Users },
    ...(ENABLE_VIRTUAL_TRY_ON
      ? [{ label: 'Probador Virtual', href: '/probador', icon: Sparkles }]
      : []),
    { label: 'Contacto', href: '/contacto', icon: Mail },
  ]

  useEffect(() => {
    if (variant !== 'drawer' || !open) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    closeBtnRef.current?.focus()
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose, variant])

  const handleLogout = () => {
    logout()
    onClose()
    router.push('/')
  }

  const categoryCounts = CATALOG_CATEGORIES.map((category) => ({
    category,
    count: PRODUCTS.filter((p) => p.category === category).length,
  }))

  const materialCounts = CATALOG_MATERIALS.map((material) => ({
    material,
    count: PRODUCTS.filter((p) => p.material === material).length,
  }))

  if (variant === 'collapsible') {
    return (
      <aside
        aria-label="Barra lateral de navegación"
        className={`hidden xl:flex flex-col border-r border-warm-stone bg-white transition-[width] duration-300 ease-out flex-shrink-0 ${
          collapsed ? 'w-16' : 'w-64'
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-warm-stone/80">
          {!collapsed && (
            <span className="font-heading text-sm font-semibold text-andean-black tracking-wide">
              Explorar colección
            </span>
          )}
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expandir barra lateral' : 'Contraer barra lateral'}
            aria-expanded={!collapsed}
            className="w-8 h-8 flex items-center justify-center rounded-sm text-stone-600 hover:bg-wool-cream hover:text-andean-black transition-colors"
          >
            {collapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>
        </div>

        <nav aria-label="Navegación secundaria" className="p-2 space-y-1">
          {navItems.map(({ label, href, icon: Icon }) => {
            const active = pathname === href
            return (
              <Link
                key={href}
                href={href}
                title={collapsed ? label : undefined}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm transition-colors ${
                  active
                    ? 'bg-andean-black text-wool-cream font-medium'
                    : 'text-stone-700 hover:bg-wool-cream hover:text-andean-black'
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                {!collapsed && <span className="truncate">{label}</span>}
              </Link>
            )
          })}
        </nav>

        {!collapsed && (
          <div className="px-4 py-4 border-t border-warm-stone/80 space-y-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-inca-gold-dark mb-2">
                Categorías
              </p>
              <ul className="space-y-1">
                {categoryCounts.map(({ category, count }) => (
                  <li key={category}>
                    <Link
                      href={`/catalogo?category=${encodeURIComponent(category)}`}
                      className="flex items-center justify-between py-1.5 text-sm text-stone-700 hover:text-inca-gold-dark transition-colors"
                    >
                      <span>{category}</span>
                      <span className="text-xs text-stone-400">({count})</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </aside>
    )
  }

  return (
    <div
      className={`fixed inset-0 z-[70] transition-visibility duration-300 ${
        open ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
      }`}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-andean-black/65 backdrop-blur-[2px] transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Drawer Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Menú lateral de Aramayus Art"
        className={`fixed inset-y-0 left-0 w-[min(86vw,340px)] bg-andean-black text-wool-cream shadow-2xl flex flex-col transition-transform duration-300 ease-out will-change-transform ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Cabecera */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <Link
            href="/"
            onClick={onClose}
            className="font-heading font-semibold tracking-[0.04em] text-xl text-inca-gold leading-tight"
          >
            Aramayus
            <span className="block text-wool-cream/80 text-[9px] tracking-[0.26em] font-sans font-light uppercase mt-0.5">
              Art Textil Andino
            </span>
          </Link>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar menú lateral"
            className="w-10 h-10 flex items-center justify-center rounded-sm text-wool-cream/70 hover:text-inca-gold hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Contenido navegable */}
        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-7">
          {/* Navegación principal */}
          <nav aria-label="Navegación principal del menú lateral">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-inca-gold mb-3">
              Navegación
            </p>
            <ul className="space-y-1">
              {navItems.map(({ label, href, icon: Icon }) => {
                const active = pathname === href
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={onClose}
                      className={`flex items-center justify-between px-3 py-3 rounded-sm text-sm transition-colors ${
                        active
                          ? 'bg-inca-gold text-andean-black font-semibold'
                          : 'text-wool-cream/85 hover:bg-white/10 hover:text-inca-gold'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                        {label}
                      </span>
                      <ChevronRight className="w-4 h-4 opacity-60" aria-hidden="true" />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Categorías reales */}
          <div className="border-t border-white/10 pt-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-inca-gold mb-3">
              Categorías
            </p>
            <ul className="space-y-1">
              {categoryCounts.map(({ category, count }) => (
                <li key={category}>
                  <Link
                    href={`/catalogo?category=${encodeURIComponent(category)}`}
                    onClick={onClose}
                    className="flex items-center justify-between px-3 py-2.5 rounded-sm text-sm text-wool-cream/80 hover:bg-white/10 hover:text-inca-gold transition-colors"
                  >
                    <span>{category}</span>
                    <span className="text-xs text-wool-cream/50">
                      {count} {count === 1 ? 'prenda' : 'prendas'}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Filtros por fibra */}
          <div className="border-t border-white/10 pt-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-inca-gold mb-3">
              Por composición
            </p>
            <ul className="space-y-1">
              {materialCounts.map(({ material, count }) => (
                <li key={material}>
                  <Link
                    href={`/catalogo?material=${encodeURIComponent(material)}`}
                    onClick={onClose}
                    className="flex items-center justify-between px-3 py-2 rounded-sm text-sm text-wool-cream/80 hover:bg-white/10 hover:text-inca-gold transition-colors"
                  >
                    <span>{material}</span>
                    <span className="text-xs text-wool-cream/50">({count})</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Accesos rápidos */}
          <div className="border-t border-white/10 pt-5 space-y-1">
            <Link
              href="/catalogo?favoritos=true"
              onClick={onClose}
              className="flex items-center justify-between px-3 py-2.5 rounded-sm text-sm text-wool-cream/80 hover:bg-white/10 hover:text-inca-gold transition-colors"
            >
              <span className="flex items-center gap-3">
                <Heart className="w-4 h-4" aria-hidden="true" />
                Mis favoritos
              </span>
              {wishlistCount > 0 && (
                <span className="bg-wiphala-red text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link
              href="/carrito"
              onClick={onClose}
              className="flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm text-wool-cream/80 hover:bg-white/10 hover:text-inca-gold transition-colors"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              Carrito de compras
            </Link>
          </div>
        </div>

        {/* Pie del Sidebar (Cuenta) */}
        <div className="px-5 py-4 border-t border-white/10 bg-black/25">
          {user ? (
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-inca-gold/20 text-inca-gold flex items-center justify-center flex-shrink-0">
                  <User className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-wool-cream truncate">
                    {user.name}
                  </p>
                  <p className="text-[11px] text-wool-cream/55 truncate">
                    {user.email}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Link
                  href="/cuenta/perfil"
                  onClick={onClose}
                  className="flex-1 text-center py-2 text-xs border border-white/20 rounded-sm hover:border-inca-gold hover:text-inca-gold transition-colors"
                >
                  Mi cuenta
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs text-red-300 border border-red-400/30 rounded-sm hover:bg-red-950/50 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Salir
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                onClose()
                openAuthLogin({ triggerElement: e.currentTarget })
              }}
              className="btn-primary w-full text-center"
            >
              Iniciar sesión
            </button>
          )}
        </div>
      </aside>
    </div>
  )
}
