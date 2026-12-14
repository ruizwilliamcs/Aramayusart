'use client'

import { useEffect } from 'react'
import { X, SlidersHorizontal } from 'lucide-react'

interface AsideProps {
  title: string
  children: React.ReactNode
  mobileOpen?: boolean
  onMobileClose?: () => void
  headerAction?: React.ReactNode
  className?: string
  ariaLabel?: string
}

/**
 * Componente semántico <aside> reutilizable.
 * - En pantallas grandes (>= lg): panel lateral sticky adaptado al flujo.
 * - En tablets/celulares (< lg): se oculta automáticamente y se abre como panel desplegable accesible.
 */
export function Aside({
  title,
  children,
  mobileOpen = false,
  onMobileClose,
  headerAction,
  className = '',
  ariaLabel,
}: AsideProps) {
  useEffect(() => {
    if (!mobileOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onMobileClose?.()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [mobileOpen, onMobileClose])

  return (
    <>
      {/* Desktop / Laptop Aside */}
      <aside
        aria-label={ariaLabel || title}
        className={`hidden lg:block w-72 xl:w-[296px] flex-shrink-0 ${className}`}
      >
        <div className="sticky top-24 bg-white border border-warm-stone rounded-sm shadow-[0_2px_10px_rgba(26,10,0,0.03)] overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-warm-stone/80 bg-wool-cream/50">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-inca-gold-dark" aria-hidden="true" />
              <h2 className="font-display text-base font-semibold text-andean-black tracking-wide">
                {title}
              </h2>
            </div>
            {headerAction}
          </div>
          <div className="p-5 max-h-[calc(100vh-10rem)] overflow-y-auto">
            {children}
          </div>
        </div>
      </aside>

      {/* Mobile / Tablet Drawer Aside */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel || title}
        >
          <div
            className="fixed inset-0 bg-andean-black/60 backdrop-blur-[2px] transition-opacity"
            onClick={onMobileClose}
            aria-hidden="true"
          />
          <aside className="fixed inset-y-0 left-0 w-[min(88vw,340px)] bg-white shadow-2xl flex flex-col z-10 animate-fade-in">
            <div className="flex items-center justify-between px-5 py-4 border-b border-warm-stone bg-wool-cream/60">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-inca-gold-dark" aria-hidden="true" />
                <h2 className="font-display text-base font-semibold text-andean-black">
                  {title}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {headerAction}
                <button
                  type="button"
                  onClick={onMobileClose}
                  aria-label="Cerrar panel de filtros"
                  className="w-9 h-9 flex items-center justify-center rounded-sm text-stone-600 hover:text-andean-black hover:bg-warm-mid transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{children}</div>
            <div className="p-4 border-t border-warm-stone bg-wool-cream/50">
              <button
                type="button"
                onClick={onMobileClose}
                className="btn-dark w-full"
              >
                Ver resultados
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
