'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { X } from 'lucide-react'
import { useAuthStore } from '@store/authStore'
import type { AuthDrawerView } from '@store/authDrawerStore'
import { AuthFormContent } from '@components/auth/AuthFormContent'

/**
 * Ruta directa /auth/login mantenida por compatibilidad (enlaces externos y AdminGuard).
 * Comparte exactamente el mismo sistema de formularios y Google OAuth que el AuthDrawer.
 */
export default function LoginPage() {
  const router = useRouter()
  const { user } = useAuthStore()
  const [view, setView] = useState<AuthDrawerView>('login')

  useEffect(() => {
    if (user) {
      router.replace(user.role === 'admin' ? '/admin/dashboard' : '/')
    }
  }, [user, router])

  const handleClose = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back()
    } else {
      router.push('/')
    }
  }

  const handleAuthenticated = () => {
    const fresh = useAuthStore.getState().user
    if (fresh?.role === 'admin') {
      router.replace('/admin/dashboard')
    } else {
      handleClose()
    }
  }

  return (
    <div className="min-h-[100dvh] bg-wool-cream flex items-center justify-center px-4 py-12">
      <div className="relative w-full max-w-[480px] bg-white border border-warm-stone rounded-sm shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 sm:px-8 h-[68px] border-b border-warm-stone/80">
          <Link href="/" className="flex flex-col leading-none">
            <span className="font-heading font-semibold text-lg tracking-[0.04em] text-andean-black">
              Aramayus
            </span>
            <span className="text-[9px] tracking-[0.26em] uppercase text-inca-gold-dark font-sans mt-0.5">
              Art Textil Andino
            </span>
          </Link>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Cerrar autenticación y volver"
            className="w-11 h-11 -mr-2 flex items-center justify-center rounded-sm text-andean-black/75 hover:text-andean-black hover:bg-wool-cream transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 sm:px-8 py-8">
          <AuthFormContent
            view={view}
            onChangeView={setView}
            onAuthenticated={handleAuthenticated}
          />
        </div>
      </div>
    </div>
  )
}
