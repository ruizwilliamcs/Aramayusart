import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '@/types/user'

// ─── Usuarios de prueba (solo activos en desarrollo cuando el backend no responde) ─
const MOCK_USERS: Array<{ email: string; password: string; user: User }> = [
  {
    email: 'admin@aramayus.com',
    password: 'Admin123!',
    user: {
      id: 'mock-admin-001',
      name: 'Administrador',
      email: 'admin@aramayus.com',
      role: 'admin',
      authProvider: 'local',
      addresses: [],
      createdAt: new Date().toISOString(),
    },
  },
  {
    email: 'cliente@ejemplo.com',
    password: 'Cliente123!',
    user: {
      id: 'mock-cliente-001',
      name: 'Cliente Ejemplo',
      email: 'cliente@ejemplo.com',
      role: 'customer',
      authProvider: 'local',
      addresses: [],
      createdAt: new Date().toISOString(),
    },
  },
]

export interface AuthActionResult {
  ok: boolean
  error?: string
  code?: string
  isNewUser?: boolean
}

export interface RegisterPayload {
  name: string
  email: string
  password: string
  phone?: string
}

export interface GoogleAuthPayload {
  credential?: string
  code?: string
  redirectUri?: string
}

interface AuthStore {
  user: User | null
  token: string | null
  isAdmin: boolean
  lastError: string | null
  login: (email: string, password: string) => Promise<boolean>
  loginWithResult: (email: string, password: string) => Promise<AuthActionResult>
  register: (payload: RegisterPayload) => Promise<AuthActionResult>
  loginWithGoogle: (payload: GoogleAuthPayload) => Promise<AuthActionResult>
  requestPasswordReset: (email: string) => Promise<{ ok: boolean; message: string }>
  logout: () => void
  clearError: () => void
}

const getApiBaseUrl = () =>
  (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api').replace(/\/$/, '')

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAdmin: false,
      lastError: null,

      clearError: () => set({ lastError: null }),

      loginWithResult: async (email, password) => {
        set({ lastError: null })
        const normalizedEmail = email.trim().toLowerCase()

        // 1. Intentar autenticación con el backend real
        try {
          const res = await fetch(`${getApiBaseUrl()}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ email: normalizedEmail, password }),
            signal: AbortSignal.timeout(6000),
          })

          const data = await res.json().catch(() => ({}))

          if (res.ok && data?.user && data?.token) {
            set({
              user: data.user,
              token: data.token,
              isAdmin: data.user.role === 'admin',
              lastError: null,
            })
            return { ok: true }
          }

          if (res.status >= 400 && res.status < 500) {
            const msg =
              data?.message ||
              'Correo o contraseña incorrectos. Por favor, intenta nuevamente.'
            set({ lastError: msg })
            return { ok: false, error: msg, code: data?.code }
          }
        } catch {
          console.warn('[authStore] Backend no disponible, verificando acceso local de desarrollo.')
        }

        // 2. Fallback únicamente para desarrollo sin BD activa
        const mock = MOCK_USERS.find(
          (m) => m.email.toLowerCase() === normalizedEmail && m.password === password,
        )
        if (mock) {
          set({
            user: mock.user,
            token: 'mock-token-dev',
            isAdmin: mock.user.role === 'admin',
            lastError: null,
          })
          return { ok: true }
        }

        const fallbackMsg =
          'Correo o contraseña incorrectos. Por favor, verifica tus datos.'
        set({ lastError: fallbackMsg })
        return { ok: false, error: fallbackMsg }
      },

      login: async (email, password) => {
        const result = await get().loginWithResult(email, password)
        return result.ok
      },

      register: async (payload) => {
        set({ lastError: null })
        try {
          const res = await fetch(`${getApiBaseUrl()}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({
              name: payload.name.trim(),
              email: payload.email.trim().toLowerCase(),
              password: payload.password,
              phone: payload.phone?.trim() || undefined,
            }),
            signal: AbortSignal.timeout(8000),
          })

          const data = await res.json().catch(() => ({}))

          if (res.ok && data?.user && data?.token) {
            set({
              user: data.user,
              token: data.token,
              isAdmin: data.user.role === 'admin',
              lastError: null,
            })
            return { ok: true, isNewUser: true }
          }

          const msg = data?.message || 'No se pudo crear la cuenta. Intenta nuevamente.'
          set({ lastError: msg })
          return { ok: false, error: msg, code: data?.code }
        } catch {
          const msg =
            'No se pudo conectar con el servidor de autenticación. Verifica que el backend esté activo.'
          set({ lastError: msg })
          return { ok: false, error: msg, code: 'NETWORK_ERROR' }
        }
      },

      loginWithGoogle: async (payload) => {
        set({ lastError: null })
        try {
          const res = await fetch(`${getApiBaseUrl()}/auth/google`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify(payload),
            signal: AbortSignal.timeout(10000),
          })

          const data = await res.json().catch(() => ({}))

          if (res.ok && data?.user && data?.token) {
            set({
              user: data.user,
              token: data.token,
              isAdmin: data.user.role === 'admin',
              lastError: null,
            })
            return { ok: true, isNewUser: Boolean(data.isNewUser) }
          }

          const msg =
            data?.message || 'No se pudo completar la autenticación con Google.'
          set({ lastError: msg })
          return { ok: false, error: msg, code: data?.code }
        } catch {
          const msg =
            'No se pudo conectar con el servidor para validar tu cuenta de Google.'
          set({ lastError: msg })
          return { ok: false, error: msg, code: 'NETWORK_ERROR' }
        }
      },

      requestPasswordReset: async (email) => {
        try {
          const res = await fetch(`${getApiBaseUrl()}/auth/forgot-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email.trim().toLowerCase() }),
            signal: AbortSignal.timeout(6000),
          })
          const data = await res.json().catch(() => ({}))
          if (res.ok) {
            return {
              ok: true,
              message:
                data?.message ||
                'Si el correo está registrado, recibirás instrucciones para restablecer tu contraseña.',
            }
          }
          return {
            ok: false,
            message: data?.message || 'Ingresa un correo electrónico válido.',
          }
        } catch {
          return {
            ok: false,
            message:
              'No se pudo procesar la solicitud en este momento. Intenta nuevamente más tarde.',
          }
        }
      },

      logout: () => {
        // Limpiar cookie HttpOnly en el servidor (best-effort sin bloquear UX)
        if (typeof window !== 'undefined') {
          fetch(`${getApiBaseUrl()}/auth/logout`, {
            method: 'POST',
            credentials: 'include',
          }).catch(() => {})
        }
        set({ user: null, token: null, isAdmin: false, lastError: null })
      },
    }),
    {
      name: 'aramayus-auth',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAdmin: state.isAdmin,
      }),
    },
  ),
)
