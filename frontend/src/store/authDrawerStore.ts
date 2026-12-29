import { create } from 'zustand'

export type AuthDrawerView = 'login' | 'register' | 'forgot'

export interface OpenAuthDrawerOptions {
  notice?: string | null
  triggerElement?: HTMLElement | null
  onSuccess?: (() => void) | null
}

interface AuthDrawerStore {
  isOpen: boolean
  view: AuthDrawerView
  notice: string | null
  triggerElement: HTMLElement | null
  onSuccess: (() => void) | null
  open: (view?: AuthDrawerView, options?: OpenAuthDrawerOptions) => void
  openLogin: (options?: OpenAuthDrawerOptions) => void
  openRegister: (options?: OpenAuthDrawerOptions) => void
  openForgot: (options?: OpenAuthDrawerOptions) => void
  setView: (view: AuthDrawerView) => void
  close: () => void
}

function captureTriggerElement(explicit?: HTMLElement | null): HTMLElement | null {
  if (explicit) return explicit
  if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
    return document.activeElement
  }
  return null
}

export const useAuthDrawerStore = create<AuthDrawerStore>((set, get) => ({
  isOpen: false,
  view: 'login',
  notice: null,
  triggerElement: null,
  onSuccess: null,

  open: (view = 'login', options) =>
    set({
      isOpen: true,
      view,
      notice: options?.notice ?? null,
      triggerElement: captureTriggerElement(options?.triggerElement),
      onSuccess: options?.onSuccess ?? null,
    }),

  openLogin: (options) => get().open('login', options),
  openRegister: (options) => get().open('register', options),
  openForgot: (options) => get().open('forgot', options),

  setView: (view) => set({ view, notice: null }),

  close: () => {
    const prevTrigger = get().triggerElement
    set({
      isOpen: false,
      notice: null,
      onSuccess: null,
      triggerElement: null,
    })
    // Restauración accesible del foco al elemento que abrió el panel
    if (prevTrigger && typeof prevTrigger.focus === 'function' && prevTrigger.isConnected) {
      window.requestAnimationFrame(() => {
        prevTrigger.focus({ preventScroll: true })
      })
    }
  },
}))
