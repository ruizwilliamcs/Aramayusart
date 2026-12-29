'use client'

import { useEffect, useRef, useCallback } from 'react'
import { X, ShieldCheck } from 'lucide-react'
import { useAuthDrawerStore } from '@store/authDrawerStore'
import { AuthFormContent } from '@components/auth/AuthFormContent'

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

/**
 * Panel lateral derecho de autenticación (Drawer / Offcanvas) inspirado en la
 * experiencia editorial minimalista de Louis Vuitton, adaptado a la identidad de Aramayus Art.
 *
 * - Posicionamiento fijo desde la derecha (420–500px en desktop, 100% en móvil).
 * - Altura dinámica `100dvh` con scroll interno compatible con teclado virtual.
 * - Bloqueo de scroll principal sin desplazamiento lateral (compensación de scrollbar)
 *   y restauración exacta de posición al cerrar.
 * - Cierre accesible mediante botón «X» siempre visible, tecla Escape o clic en el fondo.
 * - Gestión y trampa de foco WCAG 2.2 AA.
 */
export function AuthDrawer() {
  const { isOpen, view, notice, onSuccess, setView, close } = useAuthDrawerStore()
  const panelRef = useRef<HTMLElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const firstInputRef = useRef<HTMLInputElement>(null)
  const scrollBodyRef = useRef<HTMLDivElement>(null)

  const handleClose = useCallback(() => {
    close()
  }, [close])

  const handleAuthenticated = useCallback(() => {
    const callback = onSuccess
    close()
    if (callback) {
      callback()
    }
  }, [close, onSuccess])

  // Bloqueo temporal del scroll principal sin modificar el ancho de la página ni perder scrollY
  useEffect(() => {
    if (!isOpen) return

    const prevOverflow = document.body.style.overflow
    const prevPaddingRight = document.body.style.paddingRight
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth

    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }

    return () => {
      document.body.style.overflow = prevOverflow
      document.body.style.paddingRight = prevPaddingRight
    }
  }, [isOpen])

  // Foco inicial al abrir y scroll al inicio del formulario al cambiar de vista
  useEffect(() => {
    if (!isOpen) return
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0
    }
    const timer = window.setTimeout(() => {
      if (firstInputRef.current) {
        firstInputRef.current.focus({ preventScroll: true })
      } else {
        closeBtnRef.current?.focus({ preventScroll: true })
      }
    }, 80)
    return () => window.clearTimeout(timer)
  }, [isOpen, view])

  // Manejo de teclado: Escape para cerrar + Focus Trap (Tab / Shift+Tab)
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        handleClose()
        return
      }

      if (e.key !== 'Tab' || !panelRef.current) return

      const focusables = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((el) => el.offsetParent !== null)

      if (focusables.length === 0) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement as HTMLElement | null

      if (e.shiftKey) {
        if (!active || active === first || !panelRef.current.contains(active)) {
          e.preventDefault()
          last.focus()
        }
      } else if (!active || active === last || !panelRef.current.contains(active)) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, handleClose])

  return (
    <div
      className={`fixed inset-0 z-[90] transition-[visibility] duration-300 ${
        isOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
      }`}
      aria-hidden={!isOpen}
    >
      {/* Fondo oscuro semitransparente superpuesto sobre la página actual */}
      <div
        onClick={handleClose}
        data-testid="auth-drawer-backdrop"
        className={`fixed inset-0 bg-andean-black/50 transition-opacity duration-300 ease-out ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Panel lateral derecho (Drawer) */}
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-drawer-title"
        data-testid="auth-drawer-panel"
        className={`fixed inset-y-0 right-0 z-10 flex flex-col w-full sm:w-[460px] md:w-[480px] max-w-[500px] h-[100dvh] bg-white text-andean-black border-l border-warm-stone shadow-[-12px_0_40px_rgba(26,10,0,0.22)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Barra superior fija: marca + botón de cierre «X» siempre visible */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 sm:px-8 h-[68px] shrink-0 bg-white/95 backdrop-blur-sm border-b border-warm-stone/80">
          <div className="flex flex-col leading-none">
            <span className="font-heading font-semibold text-lg tracking-[0.04em] text-andean-black">
              Aramayus
            </span>
            <span className="text-[9px] tracking-[0.26em] uppercase text-inca-gold-dark font-sans mt-0.5">
              Art Textil Andino
            </span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={handleClose}
            aria-label="Cerrar panel de autenticación"
            data-testid="auth-drawer-close"
            className="w-11 h-11 -mr-2 flex items-center justify-center rounded-sm text-andean-black/75 hover:text-andean-black hover:bg-wool-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inca-gold transition-colors"
          >
            <X className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>

        {/* Contenido scrollable internamente (compatible con teclado virtual móvil) */}
        <div
          ref={scrollBodyRef}
          className="flex-1 overflow-y-auto overscroll-contain px-6 sm:px-8 py-7 sm:py-9"
        >
          {isOpen && (
            <AuthFormContent
              view={view}
              onChangeView={setView}
              onAuthenticated={handleAuthenticated}
              notice={notice}
              initialFocusRef={firstInputRef}
            />
          )}
        </div>

        {/* Pie minimalista de confianza */}
        <div className="px-6 sm:px-8 py-3.5 shrink-0 border-t border-warm-stone/70 bg-wool-cream/45 flex items-center justify-between gap-3 text-[11px] text-stone-500">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-coca-green shrink-0" aria-hidden="true" />
            Conexión cifrada y autenticación segura
          </span>
          <span className="hidden xs:inline text-stone-400">Cusco · Perú</span>
        </div>
      </aside>
    </div>
  )
}
