import React from 'react'
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { createRoot, type Root } from 'react-dom/client'
import { act } from 'react'
import { AuthDrawer } from '@components/auth/AuthDrawer'
import { useAuthDrawerStore } from '@store/authDrawerStore'
import { useAuthStore } from '@store/authStore'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

vi.mock('react-hot-toast', () => ({
  default: {
    success: vi.fn(),
    error: vi.fn(),
  },
}))

vi.mock('next/link', () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string
    children: React.ReactNode
    [key: string]: unknown
  }) => React.createElement('a', { href, ...props }, children),
}))

describe('AuthDrawer — Panel lateral de autenticación (UX estilo Louis Vuitton + Google OAuth)', () => {
  let container: HTMLDivElement
  let root: Root

  beforeEach(() => {
    container = document.createElement('div')
    document.body.appendChild(container)
    root = createRoot(container)
    document.body.style.overflow = ''
    document.body.style.paddingRight = ''
    useAuthDrawerStore.setState({
      isOpen: false,
      view: 'login',
      notice: null,
      triggerElement: null,
      onSuccess: null,
    })
    useAuthStore.setState({
      user: null,
      token: null,
      isAdmin: false,
      lastError: null,
    })
  })

  afterEach(async () => {
    await act(async () => {
      root.unmount()
    })
    container.remove()
    vi.restoreAllMocks()
  })

  const renderDrawer = async () => {
    await act(async () => {
      root.render(React.createElement(AuthDrawer))
    })
  }

  it('abre el panel lateral desde la derecha, bloquea scroll y lo restaura al cerrar con «X»', async () => {
    await renderDrawer()

    await act(async () => {
      useAuthDrawerStore.getState().openLogin()
    })

    const dialog = container.querySelector('[role="dialog"]')
    expect(dialog).not.toBeNull()
    expect(dialog?.getAttribute('aria-modal')).toBe('true')
    expect(document.body.style.overflow).toBe('hidden')

    const closeBtn = container.querySelector<HTMLButtonElement>(
      '[data-testid="auth-drawer-close"]',
    )
    expect(closeBtn).not.toBeNull()
    expect(closeBtn?.getAttribute('aria-label')).toContain('Cerrar')

    await act(async () => {
      closeBtn?.click()
    })

    expect(useAuthDrawerStore.getState().isOpen).toBe(false)
    expect(document.body.style.overflow).toBe('')
  })

  it('cierra el panel mediante la tecla Escape y clic en el fondo oscuro sin cambiar la URL', async () => {
    const initialPath = window.location.pathname
    await renderDrawer()

    await act(async () => {
      useAuthDrawerStore.getState().openLogin()
    })
    expect(useAuthDrawerStore.getState().isOpen).toBe(true)

    await act(async () => {
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    })
    expect(useAuthDrawerStore.getState().isOpen).toBe(false)
    expect(window.location.pathname).toBe(initialPath)

    // Reabrir y cerrar por backdrop
    await act(async () => {
      useAuthDrawerStore.getState().openLogin()
    })
    const backdrop = container.querySelector<HTMLDivElement>(
      '[data-testid="auth-drawer-backdrop"]',
    )
    await act(async () => {
      backdrop?.click()
    })
    expect(useAuthDrawerStore.getState().isOpen).toBe(false)
    expect(window.location.pathname).toBe(initialPath)
  })

  it('cambia suavemente entre Iniciar sesión, Crear una cuenta y Recuperar contraseña en el mismo panel', async () => {
    await renderDrawer()

    await act(async () => {
      useAuthDrawerStore.getState().openLogin()
    })

    expect(container.textContent).toContain('Bienvenido a Aramayus Art')
    expect(container.textContent).toContain('Continuar con Google')

    // Cambiar a Registro
    const createAccountBtn = Array.from(container.querySelectorAll('button')).find(
      (b) => b.textContent?.trim() === 'Crear una cuenta',
    )
    expect(createAccountBtn).toBeDefined()

    await act(async () => {
      createAccountBtn?.click()
    })

    expect(useAuthDrawerStore.getState().view).toBe('register')
    expect(container.textContent).toContain('Nombres *')
    expect(container.textContent).toContain('Apellidos *')
    expect(container.textContent).toContain('Términos y Condiciones')
    expect(container.textContent).toContain('Continuar con Google')
    // Botón de cierre X siempre visible
    expect(container.querySelector('[data-testid="auth-drawer-close"]')).not.toBeNull()

    // Regresar a Login
    const backToLoginBtn = Array.from(container.querySelectorAll('button')).find(
      (b) => b.textContent?.trim() === 'Iniciar sesión',
    )
    await act(async () => {
      backToLoginBtn?.click()
    })
    expect(useAuthDrawerStore.getState().view).toBe('login')
  })

  it('permite mostrar/ocultar la contraseña y valida campos en inicio de sesión', async () => {
    await renderDrawer()
    await act(async () => {
      useAuthDrawerStore.getState().openLogin()
    })

    const pwInput = container.querySelector<HTMLInputElement>('input[type="password"]')
    expect(pwInput).not.toBeNull()

    const toggleBtn = container.querySelector<HTMLButtonElement>(
      'button[aria-label="Mostrar contraseña"]',
    )
    expect(toggleBtn).not.toBeNull()

    await act(async () => {
      toggleBtn?.click()
    })
    expect(pwInput?.type).toBe('text')

    // Enviar formulario vacío debe mostrar error de validación
    const form = container.querySelector('form')
    await act(async () => {
      form?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
    })
    expect(container.querySelector('[role="alert"]')?.textContent).toContain(
      'correo electrónico válido',
    )
  })

  it('no simula una autenticación exitosa con Google si faltan credenciales OAuth configuradas', async () => {
    await renderDrawer()
    await act(async () => {
      useAuthDrawerStore.getState().openLogin()
    })

    const googleBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Continuar con Google'),
    )
    expect(googleBtn).toBeDefined()

    await act(async () => {
      googleBtn?.click()
    })

    expect(useAuthStore.getState().user).toBeNull()
    expect(useAuthDrawerStore.getState().isOpen).toBe(true)
    expect(container.textContent).toContain('NEXT_PUBLIC_GOOGLE_CLIENT_ID')
  })
})
