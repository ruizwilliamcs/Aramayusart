import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { useAuthStore } from '@store/authStore'

describe('Seguridad y flujos de autenticación (authStore)', () => {
  const originalFetch = globalThis.fetch

  beforeEach(() => {
    useAuthStore.setState({
      user: null,
      token: null,
      isAdmin: false,
      lastError: null,
    })
  })

  afterEach(() => {
    globalThis.fetch = originalFetch
    vi.restoreAllMocks()
  })

  it('inicia sesión tradicional contra el backend y actualiza estado de sesión', async () => {
    globalThis.fetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => ({
        token: 'jwt-real-token',
        user: {
          id: 'u-1',
          name: 'Ana Quispe',
          email: 'ana@aramayus.com',
          role: 'customer',
          authProvider: 'local',
          addresses: [],
          createdAt: '2026-01-01T00:00:00.000Z',
        },
      }),
    }) as unknown as typeof fetch

    const res = await useAuthStore.getState().loginWithResult('ana@aramayus.com', 'ClaveSegura123!')
    expect(res.ok).toBe(true)
    expect(useAuthStore.getState().user?.email).toBe('ana@aramayus.com')
    expect(useAuthStore.getState().token).toBe('jwt-real-token')
    expect(useAuthStore.getState().isAdmin).toBe(false)
  })

  it('rechaza credenciales inválidas (401) sin caer al fallback mock', async () => {
    globalThis.fetch = vi.fn().mockResolvedValueOnce({
      ok: false,
      status: 401,
      json: async () => ({ message: 'Correo o contraseña incorrectos.' }),
    }) as unknown as typeof fetch

    const res = await useAuthStore.getState().loginWithResult('admin@aramayus.com', 'WrongPass')
    expect(res.ok).toBe(false)
    expect(res.error).toContain('incorrectos')
    expect(useAuthStore.getState().user).toBeNull()
  })

  it('previene cuentas duplicadas (409) durante el registro tradicional', async () => {
    globalThis.fetch = vi.fn().mockResolvedValueOnce({
      ok: false,
      status: 409,
      json: async () => ({
        code: 'EMAIL_ALREADY_REGISTERED',
        message: 'Ya existe una cuenta registrada con este correo electrónico.',
      }),
    }) as unknown as typeof fetch

    const res = await useAuthStore.getState().register({
      name: 'Ana Quispe',
      email: 'ana@aramayus.com',
      password: 'Password123!',
    })
    expect(res.ok).toBe(false)
    expect(res.code).toBe('EMAIL_ALREADY_REGISTERED')
    expect(useAuthStore.getState().user).toBeNull()
  })

  it('no vincula automáticamente cuentas locales existentes con Google (409 ACCOUNT_LINK_REQUIRED)', async () => {
    globalThis.fetch = vi.fn().mockResolvedValueOnce({
      ok: false,
      status: 409,
      json: async () => ({
        code: 'ACCOUNT_LINK_REQUIRED',
        message:
          'Ya existe una cuenta registrada con este correo electrónico. Inicia sesión con tu contraseña para verificar tu identidad y vincular tu cuenta de Google de forma segura.',
      }),
    }) as unknown as typeof fetch

    const res = await useAuthStore.getState().loginWithGoogle({
      code: 'oauth-auth-code-sample',
      redirectUri: 'postmessage',
    })
    expect(res.ok).toBe(false)
    expect(res.code).toBe('ACCOUNT_LINK_REQUIRED')
    expect(useAuthStore.getState().user).toBeNull()
  })

  it('inicia sesión correctamente cuando el backend valida el código OAuth de Google', async () => {
    globalThis.fetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      status: 201,
      json: async () => ({
        token: 'jwt-google-token',
        isNewUser: true,
        user: {
          id: 'g-1',
          name: 'Mateo Condori',
          email: 'mateo@gmail.com',
          role: 'customer',
          authProvider: 'google',
          emailVerified: true,
          addresses: [],
          createdAt: '2026-01-01T00:00:00.000Z',
        },
      }),
    }) as unknown as typeof fetch

    const res = await useAuthStore.getState().loginWithGoogle({
      code: 'valid-google-code',
      redirectUri: 'postmessage',
    })
    expect(res.ok).toBe(true)
    expect(res.isNewUser).toBe(true)
    expect(useAuthStore.getState().user?.authProvider).toBe('google')
    expect(useAuthStore.getState().token).toBe('jwt-google-token')
  })

  it('cierra sesión correctamente limpiando usuario, token y llamando a /auth/logout', () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    globalThis.fetch = fetchMock as unknown as typeof fetch

    useAuthStore.setState({
      user: {
        id: 'u-1',
        name: 'Ana Quispe',
        email: 'ana@aramayus.com',
        role: 'customer',
        addresses: [],
        createdAt: '2026-01-01T00:00:00.000Z',
      },
      token: 'jwt-token',
      isAdmin: false,
      lastError: null,
    })

    useAuthStore.getState().logout()

    expect(useAuthStore.getState().user).toBeNull()
    expect(useAuthStore.getState().token).toBeNull()
    expect(useAuthStore.getState().isAdmin).toBe(false)
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/auth/logout'),
      expect.objectContaining({ method: 'POST', credentials: 'include' }),
    )
  })
})
