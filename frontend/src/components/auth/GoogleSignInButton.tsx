'use client'

import { useState, useCallback, useEffect } from 'react'
import { Loader2 } from 'lucide-react'
import { useAuthStore, type AuthActionResult } from '@store/authStore'

declare global {
  interface Window {
    google?: {
      accounts?: {
        oauth2?: {
          initCodeClient: (config: {
            client_id: string
            scope: string
            ux_mode: 'popup' | 'redirect'
            state?: string
            select_account?: boolean
            callback: (response: {
              code?: string
              state?: string
              error?: string
              error_description?: string
            }) => void
            error_callback?: (error: { type?: string; message?: string }) => void
          }) => {
            requestCode: () => void
          }
        }
      }
    }
  }
}

const GIS_SCRIPT_ID = 'google-identity-services-sdk'
const GIS_SCRIPT_SRC = 'https://accounts.google.com/gsi/client'

let gisLoadPromise: Promise<void> | null = null

function loadGoogleIdentityScript(): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Entorno sin navegador'))
  }
  if (window.google?.accounts?.oauth2) {
    return Promise.resolve()
  }
  if (gisLoadPromise) return gisLoadPromise

  gisLoadPromise = new Promise<void>((resolve, reject) => {
    const existing = document.getElementById(GIS_SCRIPT_ID) as HTMLScriptElement | null
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true })
      existing.addEventListener('error', () => {
        gisLoadPromise = null
        reject(new Error('No se pudo cargar Google Identity Services.'))
      }, { once: true })
      return
    }

    const script = document.createElement('script')
    script.id = GIS_SCRIPT_ID
    script.src = GIS_SCRIPT_SRC
    script.async = true
    script.defer = true
    script.onload = () => resolve()
    script.onerror = () => {
      gisLoadPromise = null
      reject(new Error('No se pudo cargar Google Identity Services.'))
    }
    document.head.appendChild(script)
  })

  return gisLoadPromise
}

function generateOAuthState(): string {
  const bytes = new Uint8Array(16)
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(bytes)
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

/** Logotipo oficial de Google (4 colores según directrices de identidad de Google) */
function GoogleOfficialLogo() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
    >
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
      <path fill="none" d="M0 0h48v48H0z" />
    </svg>
  )
}

interface GoogleSignInButtonProps {
  disabled?: boolean
  onSuccess: (result: AuthActionResult) => void
  onError: (message: string, code?: string) => void
}

export function GoogleSignInButton({
  disabled = false,
  onSuccess,
  onError,
}: GoogleSignInButtonProps) {
  const loginWithGoogle = useAuthStore((s) => s.loginWithGoogle)
  const [loading, setLoading] = useState(false)

  const clientId = (process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '').trim()

  // Precargar SDK oficial solo si las credenciales públicas de Google están configuradas
  useEffect(() => {
    if (!clientId) return
    loadGoogleIdentityScript().catch(() => {
      // Se reintentará y reportará si el usuario hace clic
    })
  }, [clientId])

  const handleGoogleClick = useCallback(async () => {
    if (loading || disabled) return

    if (!clientId) {
      onError(
        'El acceso con Google está listo para activarse, pero falta configurar NEXT_PUBLIC_GOOGLE_CLIENT_ID y las credenciales OAuth de Google Cloud en el entorno.',
        'GOOGLE_NOT_CONFIGURED',
      )
      return
    }

    setLoading(true)

    try {
      await loadGoogleIdentityScript()

      if (!window.google?.accounts?.oauth2) {
        setLoading(false)
        onError(
          'No se pudo inicializar el servicio oficial de Google Identity. Verifica tu conexión o bloqueador de ventanas emergentes.',
        )
        return
      }

      const expectedState = generateOAuthState()

      const codeClient = window.google.accounts.oauth2.initCodeClient({
        client_id: clientId,
        scope: 'openid email profile',
        ux_mode: 'popup',
        state: expectedState,
        select_account: true,
        callback: async (response) => {
          if (response.error) {
            setLoading(false)
            if (response.error === 'access_denied') {
              onError('Se canceló el inicio de sesión con Google.')
            } else {
              onError(
                response.error_description ||
                  'No se pudo autorizar tu cuenta de Google.',
              )
            }
            return
          }

          if (!response.code) {
            setLoading(false)
            onError('Google no devolvió un código de autorización válido.')
            return
          }

          // Protección CSRF en flujo OAuth 2.0 popup
          if (response.state !== expectedState) {
            setLoading(false)
            onError(
              'Error de validación de seguridad (CSRF). Intenta iniciar sesión con Google nuevamente.',
              'CSRF_MISMATCH',
            )
            return
          }

          const result = await loginWithGoogle({
            code: response.code,
            redirectUri: 'postmessage',
          })

          setLoading(false)

          if (result.ok) {
            onSuccess(result)
          } else {
            onError(
              result.error || 'No se pudo completar el acceso con Google.',
              result.code,
            )
          }
        },
        error_callback: (err) => {
          setLoading(false)
          if (err?.type === 'popup_closed') {
            return
          }
          if (err?.type === 'popup_failed_to_open') {
            onError(
              'Tu navegador bloqueó la ventana emergente de Google. Permite ventanas emergentes para este sitio e intenta nuevamente.',
            )
            return
          }
          onError('No se pudo abrir el selector de cuentas de Google.')
        },
      })

      codeClient.requestCode()
    } catch {
      setLoading(false)
      onError(
        'No se pudo conectar con Google Identity Services. Verifica tu conexión e intenta nuevamente.',
      )
    }
  }, [clientId, disabled, loading, loginWithGoogle, onError, onSuccess])

  return (
    <button
      type="button"
      onClick={handleGoogleClick}
      disabled={disabled || loading}
      aria-busy={loading}
      className="w-full min-h-[46px] px-4 py-2.5 bg-white text-[#1F1F1F] border border-[#DADCE0] rounded-sm font-sans text-sm font-medium tracking-[0.01em] flex items-center justify-center gap-3 hover:bg-[#F8F9FA] hover:border-[#C6C9CE] hover:shadow-[0_1px_3px_rgba(26,10,0,0.08)] active:bg-[#F1F3F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inca-gold transition-all disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin text-stone-600" aria-hidden="true" />
      ) : (
        <GoogleOfficialLogo />
      )}
      <span>{loading ? 'Conectando con Google...' : 'Continuar con Google'}</span>
    </button>
  )
}
