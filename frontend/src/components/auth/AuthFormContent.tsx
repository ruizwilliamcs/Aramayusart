'use client'

import { useState, useEffect, useId } from 'react'
import Link from 'next/link'
import {
  Eye,
  EyeOff,
  AlertCircle,
  Loader2,
  CheckCircle2,
  ArrowLeft,
  Info,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuthStore, type AuthActionResult } from '@store/authStore'
import type { AuthDrawerView } from '@store/authDrawerStore'
import { GoogleSignInButton } from '@components/auth/GoogleSignInButton'

interface AuthFormContentProps {
  view: AuthDrawerView
  onChangeView: (view: AuthDrawerView) => void
  onAuthenticated: (result?: AuthActionResult) => void
  notice?: string | null
  initialFocusRef?: React.RefObject<HTMLInputElement>
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function getPasswordStrength(password: string): number {
  if (!password) return 0
  let score = 0
  if (password.length >= 8) score++
  if (/[A-Z]/.test(password)) score++
  if (/[0-9]/.test(password)) score++
  if (/[^A-Za-z0-9]/.test(password)) score++
  return score
}

export function AuthFormContent({
  view,
  onChangeView,
  onAuthenticated,
  notice,
  initialFocusRef,
}: AuthFormContentProps) {
  const idPrefix = useId()
  const { loginWithResult, register, requestPasswordReset } = useAuthStore()

  // Estado Login
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [showLoginPw, setShowLoginPw] = useState(false)

  // Estado Registro
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [regEmail, setRegEmail] = useState('')
  const [regPhone, setRegPhone] = useState('')
  const [regPassword, setRegPassword] = useState('')
  const [regConfirm, setRegConfirm] = useState('')
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [showRegPw, setShowRegPw] = useState(false)
  const [showRegConfirm, setShowRegConfirm] = useState(false)

  // Estado Recuperación
  const [forgotEmail, setForgotEmail] = useState('')
  const [forgotMessage, setForgotMessage] = useState<string | null>(null)

  // Estado general
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [infoBanner, setInfoBanner] = useState<string | null>(null)

  // Limpiar mensajes transitorios al cambiar de vista dentro del panel
  useEffect(() => {
    setError(null)
    setInfoBanner(null)
    setForgotMessage(null)
  }, [view])

  const handleGoogleSuccess = (result: AuthActionResult) => {
    setError(null)
    setInfoBanner(null)
    const freshUser = useAuthStore.getState().user
    toast.success(
      result.isNewUser
        ? `¡Bienvenido a Aramayus Art, ${freshUser?.name || ''}!`
        : `¡Hola de nuevo, ${freshUser?.name || ''}!`,
    )
    onAuthenticated(result)
  }

  const handleGoogleError = (message: string, code?: string) => {
    if (code === 'GOOGLE_NOT_CONFIGURED') {
      setError(null)
      setInfoBanner(message)
      return
    }
    setInfoBanner(null)
    setError(message)
  }

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setInfoBanner(null)

    const trimmedEmail = loginEmail.trim()
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setError('Ingresa un correo electrónico válido.')
      return
    }
    if (!loginPassword) {
      setError('Ingresa tu contraseña.')
      return
    }

    setLoading(true)
    const result = await loginWithResult(trimmedEmail, loginPassword)
    setLoading(false)

    if (!result.ok) {
      setError(
        result.error ||
          'Correo o contraseña incorrectos. Por favor, intenta nuevamente.',
      )
      return
    }

    const freshUser = useAuthStore.getState().user
    toast.success(`¡Bienvenido de vuelta, ${freshUser?.name || 'cliente'}!`)
    onAuthenticated(result)
  }

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setInfoBanner(null)

    const cleanFirst = firstName.trim()
    const cleanLast = lastName.trim()
    const cleanEmail = regEmail.trim()

    if (cleanFirst.length < 2) {
      setError('Ingresa tus nombres (mínimo 2 caracteres).')
      return
    }
    if (cleanLast.length < 2) {
      setError('Ingresa tus apellidos (mínimo 2 caracteres).')
      return
    }
    if (!EMAIL_REGEX.test(cleanEmail)) {
      setError('Ingresa un correo electrónico válido.')
      return
    }
    if (regPassword.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres.')
      return
    }
    if (regPassword !== regConfirm) {
      setError('Las contraseñas no coinciden.')
      return
    }
    if (!acceptTerms) {
      setError(
        'Debes aceptar los Términos y Condiciones y la Política de Privacidad para crear tu cuenta.',
      )
      return
    }

    setLoading(true)
    const result = await register({
      name: `${cleanFirst} ${cleanLast}`.trim(),
      email: cleanEmail,
      password: regPassword,
      phone: regPhone.trim() || undefined,
    })
    setLoading(false)

    if (!result.ok) {
      setError(result.error || 'No se pudo crear tu cuenta. Intenta nuevamente.')
      return
    }

    toast.success('¡Cuenta creada con éxito! Bienvenido a Aramayus Art.')
    onAuthenticated(result)
  }

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setForgotMessage(null)

    const trimmedEmail = forgotEmail.trim()
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setError('Ingresa un correo electrónico válido.')
      return
    }

    setLoading(true)
    const res = await requestPasswordReset(trimmedEmail)
    setLoading(false)

    if (!res.ok) {
      setError(res.message)
      return
    }

    setForgotMessage(res.message)
  }

  const pwStrength = getPasswordStrength(regPassword)
  const strengthLabels = ['', 'Débil', 'Regular', 'Buena', 'Fuerte']
  const strengthColors = [
    '',
    'bg-wiphala-red',
    'bg-amber-500',
    'bg-inca-gold',
    'bg-coca-green',
  ]

  return (
    <div className="space-y-6">
      {/* Aviso contextual opcional (p. ej. al abrir desde checkout) */}
      {notice && (
        <div
          role="status"
          className="flex items-start gap-2.5 p-3.5 bg-wool-cream border border-inca-gold/35 rounded-sm text-andean-black text-xs leading-relaxed"
        >
          <Info className="w-4 h-4 shrink-0 text-inca-gold-dark mt-0.5" aria-hidden="true" />
          <span>{notice}</span>
        </div>
      )}

      {/* Banner de error accesible */}
      {error && (
        <div
          role="alert"
          aria-live="assertive"
          className="flex items-start gap-2.5 p-3.5 bg-red-50/90 border border-wiphala-red/25 rounded-sm text-wiphala-red text-xs sm:text-sm leading-relaxed"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {/* Banner informativo (p. ej. Google pendiente de configuración OAuth) */}
      {infoBanner && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-2.5 p-3.5 bg-wool-cream border border-warm-stone rounded-sm text-stone-700 text-xs leading-relaxed"
        >
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-inca-gold-dark" aria-hidden="true" />
          <span>{infoBanner}</span>
        </div>
      )}

      {/* ═══════════ VISTA: INICIAR SESIÓN ═══════════ */}
      {view === 'login' && (
        <div key="auth-view-login" className="animate-fade-in space-y-6">
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-inca-gold-dark">
              Bienvenido a Aramayus Art
            </p>
            <h2
              id="auth-drawer-title"
              className="font-heading text-2xl sm:text-[26px] font-semibold text-andean-black tracking-tight"
            >
              Iniciar sesión
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Inicia sesión para acceder a tu cuenta y disfrutar de una
              experiencia de compra personalizada.
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4" noValidate>
            <div className="flex justify-end -mb-2">
              <span className="text-[11px] text-stone-400">
                Campos obligatorios *
              </span>
            </div>

            {/* Correo electrónico */}
            <div>
              <label
                htmlFor={`${idPrefix}-login-email`}
                className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-andean-black/85 mb-1.5"
              >
                Correo electrónico *
              </label>
              <input
                ref={initialFocusRef}
                id={`${idPrefix}-login-email`}
                type="email"
                autoComplete="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="nombre@correo.com"
                className="w-full min-h-[46px] px-3.5 py-2.5 bg-white border border-warm-stone rounded-sm text-sm text-andean-black placeholder:text-stone-400 focus:outline-none focus:border-andean-black focus:ring-1 focus:ring-andean-black transition-colors"
              />
            </div>

            {/* Contraseña */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label
                  htmlFor={`${idPrefix}-login-password`}
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-andean-black/85"
                >
                  Contraseña *
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setForgotEmail(loginEmail)
                    onChangeView('forgot')
                  }}
                  className="text-xs text-stone-600 hover:text-andean-black underline underline-offset-4 transition-colors"
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
              <div className="relative">
                <input
                  id={`${idPrefix}-login-password`}
                  type={showLoginPw ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Ingresa tu contraseña"
                  className="w-full min-h-[46px] pl-3.5 pr-11 py-2.5 bg-white border border-warm-stone rounded-sm text-sm text-andean-black placeholder:text-stone-400 focus:outline-none focus:border-andean-black focus:ring-1 focus:ring-andean-black transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPw((prev) => !prev)}
                  aria-label={
                    showLoginPw ? 'Ocultar contraseña' : 'Mostrar contraseña'
                  }
                  aria-pressed={showLoginPw}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-stone-500 hover:text-andean-black transition-colors rounded-sm"
                >
                  {showLoginPw ? (
                    <EyeOff className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Eye className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Botón principal */}
            <button
              type="submit"
              disabled={loading}
              className="w-full min-h-[48px] px-6 py-3 bg-andean-black text-wool-cream text-xs font-heading font-semibold uppercase tracking-[0.16em] rounded-sm hover:bg-inca-gold hover:text-andean-black active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  Iniciando sesión...
                </>
              ) : (
                'Iniciar sesión'
              )}
            </button>
          </form>

          {/* Separador visual elegante */}
          <div className="relative flex items-center gap-3 py-1" role="separator">
            <div className="flex-1 h-px bg-warm-stone" />
            <span className="text-[11px] uppercase tracking-[0.16em] text-stone-400">
              o
            </span>
            <div className="flex-1 h-px bg-warm-stone" />
          </div>

          {/* Botón oficial de Google */}
          <GoogleSignInButton
            disabled={loading}
            onSuccess={handleGoogleSuccess}
            onError={handleGoogleError}
          />

          {/* Cambio a creación de cuenta */}
          <div className="pt-5 border-t border-warm-stone/80 space-y-3">
            <div className="space-y-1">
              <p className="text-sm font-medium text-andean-black">
                ¿Aún no tienes una cuenta en Aramayus Art?
              </p>
              <p className="text-xs text-stone-500 leading-relaxed">
                Crea tu perfil para guardar tus prendas favoritas y agilizar tus
                compras.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onChangeView('register')}
              className="w-full min-h-[46px] px-5 py-2.5 bg-transparent border border-andean-black text-andean-black text-xs font-heading font-semibold uppercase tracking-[0.16em] rounded-sm hover:bg-andean-black hover:text-wool-cream transition-colors"
            >
              Crear una cuenta
            </button>
          </div>
        </div>
      )}

      {/* ═══════════ VISTA: CREAR UNA CUENTA ═══════════ */}
      {view === 'register' && (
        <div key="auth-view-register" className="animate-fade-in space-y-5">
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-inca-gold-dark">
              Aramayus Art · Nueva cuenta
            </p>
            <h2
              id="auth-drawer-title"
              className="font-heading text-2xl sm:text-[26px] font-semibold text-andean-black tracking-tight"
            >
              Crear una cuenta
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Regístrate sin abandonar la página para acceder a tu perfil y
              seguimiento de pedidos.
            </p>
          </div>

          {/* Registro rápido con Google */}
          <GoogleSignInButton
            disabled={loading}
            onSuccess={handleGoogleSuccess}
            onError={handleGoogleError}
          />

          <div className="relative flex items-center gap-3" role="separator">
            <div className="flex-1 h-px bg-warm-stone" />
            <span className="text-[11px] uppercase tracking-[0.14em] text-stone-400">
              o regístrate con tu correo
            </span>
            <div className="flex-1 h-px bg-warm-stone" />
          </div>

          <form onSubmit={handleRegisterSubmit} className="space-y-3.5" noValidate>
            <div className="flex justify-end -mb-1.5">
              <span className="text-[11px] text-stone-400">
                Campos obligatorios *
              </span>
            </div>

            {/* Nombres y Apellidos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor={`${idPrefix}-first-name`}
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-andean-black/85 mb-1.5"
                >
                  Nombres *
                </label>
                <input
                  ref={initialFocusRef}
                  id={`${idPrefix}-first-name`}
                  type="text"
                  autoComplete="given-name"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Tus nombres"
                  className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-warm-stone rounded-sm text-sm text-andean-black placeholder:text-stone-400 focus:outline-none focus:border-andean-black focus:ring-1 focus:ring-andean-black transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor={`${idPrefix}-last-name`}
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-andean-black/85 mb-1.5"
                >
                  Apellidos *
                </label>
                <input
                  id={`${idPrefix}-last-name`}
                  type="text"
                  autoComplete="family-name"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Tus apellidos"
                  className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-warm-stone rounded-sm text-sm text-andean-black placeholder:text-stone-400 focus:outline-none focus:border-andean-black focus:ring-1 focus:ring-andean-black transition-colors"
                />
              </div>
            </div>

            {/* Correo electrónico */}
            <div>
              <label
                htmlFor={`${idPrefix}-reg-email`}
                className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-andean-black/85 mb-1.5"
              >
                Correo electrónico *
              </label>
              <input
                id={`${idPrefix}-reg-email`}
                type="email"
                autoComplete="email"
                required
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                placeholder="nombre@correo.com"
                className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-warm-stone rounded-sm text-sm text-andean-black placeholder:text-stone-400 focus:outline-none focus:border-andean-black focus:ring-1 focus:ring-andean-black transition-colors"
              />
            </div>

            {/* Teléfono opcional (campo existente conservado) */}
            <div>
              <label
                htmlFor={`${idPrefix}-reg-phone`}
                className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-andean-black/85 mb-1.5"
              >
                Teléfono{' '}
                <span className="normal-case font-normal tracking-normal text-stone-400">
                  (opcional)
                </span>
              </label>
              <input
                id={`${idPrefix}-reg-phone`}
                type="tel"
                autoComplete="tel"
                value={regPhone}
                onChange={(e) => setRegPhone(e.target.value)}
                placeholder="+51 999 999 999"
                className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-warm-stone rounded-sm text-sm text-andean-black placeholder:text-stone-400 focus:outline-none focus:border-andean-black focus:ring-1 focus:ring-andean-black transition-colors"
              />
            </div>

            {/* Contraseña */}
            <div>
              <label
                htmlFor={`${idPrefix}-reg-password`}
                className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-andean-black/85 mb-1.5"
              >
                Contraseña *
              </label>
              <div className="relative">
                <input
                  id={`${idPrefix}-reg-password`}
                  type={showRegPw ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="Mínimo 8 caracteres"
                  className="w-full min-h-[44px] pl-3.5 pr-11 py-2 bg-white border border-warm-stone rounded-sm text-sm text-andean-black placeholder:text-stone-400 focus:outline-none focus:border-andean-black focus:ring-1 focus:ring-andean-black transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowRegPw((prev) => !prev)}
                  aria-label={
                    showRegPw ? 'Ocultar contraseña' : 'Mostrar contraseña'
                  }
                  aria-pressed={showRegPw}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-stone-500 hover:text-andean-black transition-colors rounded-sm"
                >
                  {showRegPw ? (
                    <EyeOff className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Eye className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {regPassword && (
                <div className="mt-2" aria-live="polite">
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4].map((level) => (
                      <div
                        key={level}
                        className={`h-1 flex-1 rounded-full transition-colors ${
                          level <= pwStrength
                            ? strengthColors[pwStrength]
                            : 'bg-warm-stone'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-[11px] text-stone-500">
                    Seguridad de la contraseña:{' '}
                    <span className="font-medium text-andean-black">
                      {strengthLabels[pwStrength]}
                    </span>
                  </p>
                </div>
              )}
            </div>

            {/* Confirmar contraseña */}
            <div>
              <label
                htmlFor={`${idPrefix}-reg-confirm`}
                className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-andean-black/85 mb-1.5"
              >
                Confirmar contraseña *
              </label>
              <div className="relative">
                <input
                  id={`${idPrefix}-reg-confirm`}
                  type={showRegConfirm ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={regConfirm}
                  onChange={(e) => setRegConfirm(e.target.value)}
                  placeholder="Repite tu contraseña"
                  className={`w-full min-h-[44px] pl-3.5 pr-11 py-2 bg-white border rounded-sm text-sm text-andean-black placeholder:text-stone-400 focus:outline-none focus:ring-1 transition-colors ${
                    regConfirm && regConfirm !== regPassword
                      ? 'border-wiphala-red focus:border-wiphala-red focus:ring-wiphala-red'
                      : 'border-warm-stone focus:border-andean-black focus:ring-andean-black'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowRegConfirm((prev) => !prev)}
                  aria-label={
                    showRegConfirm
                      ? 'Ocultar confirmación de contraseña'
                      : 'Mostrar confirmación de contraseña'
                  }
                  aria-pressed={showRegConfirm}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-stone-500 hover:text-andean-black transition-colors rounded-sm"
                >
                  {showRegConfirm ? (
                    <EyeOff className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Eye className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {regConfirm && regConfirm !== regPassword && (
                <p className="text-[11px] text-wiphala-red mt-1">
                  Las contraseñas no coinciden.
                </p>
              )}
            </div>

            {/* Aceptación de términos y condiciones existentes */}
            <label className="flex items-start gap-2.5 pt-1 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                required
                className="mt-0.5 w-4 h-4 rounded-sm border-warm-stone accent-andean-black shrink-0"
              />
              <span className="text-xs text-stone-600 leading-relaxed">
                Acepto los{' '}
                <Link
                  href="/terminos-y-condiciones"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-andean-black underline underline-offset-2 hover:text-inca-gold-dark"
                >
                  Términos y Condiciones
                </Link>{' '}
                y la{' '}
                <Link
                  href="/politica-de-privacidad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-andean-black underline underline-offset-2 hover:text-inca-gold-dark"
                >
                  Política de Privacidad
                </Link>{' '}
                de Aramayus Art.
              </span>
            </label>

            {/* Botón crear cuenta */}
            <button
              type="submit"
              disabled={loading}
              className="w-full min-h-[48px] px-6 py-3 bg-andean-black text-wool-cream text-xs font-heading font-semibold uppercase tracking-[0.16em] rounded-sm hover:bg-inca-gold hover:text-andean-black active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  Creando cuenta...
                </>
              ) : (
                'Crear una cuenta'
              )}
            </button>
          </form>

          {/* Regresar al inicio de sesión */}
          <div className="pt-4 border-t border-warm-stone/80 flex items-center justify-between gap-3">
            <span className="text-xs text-stone-600">¿Ya tienes una cuenta?</span>
            <button
              type="button"
              onClick={() => onChangeView('login')}
              className="text-xs font-semibold uppercase tracking-[0.14em] text-andean-black underline underline-offset-4 hover:text-inca-gold-dark transition-colors"
            >
              Iniciar sesión
            </button>
          </div>
        </div>
      )}

      {/* ═══════════ VISTA: RECUPERAR CONTRASEÑA ═══════════ */}
      {view === 'forgot' && (
        <div key="auth-view-forgot" className="animate-fade-in space-y-6">
          <button
            type="button"
            onClick={() => onChangeView('login')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 hover:text-andean-black transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Volver a iniciar sesión
          </button>

          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-inca-gold-dark">
              Recuperación de acceso
            </p>
            <h2
              id="auth-drawer-title"
              className="font-heading text-2xl font-semibold text-andean-black tracking-tight"
            >
              Recuperar contraseña
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Ingresa tu correo electrónico registrado y te enviaremos las
              instrucciones para restablecer tu acceso.
            </p>
          </div>

          {forgotMessage ? (
            <div
              role="status"
              className="p-4 bg-coca-green/10 border border-coca-green/25 rounded-sm space-y-3"
            >
              <div className="flex items-start gap-2.5 text-coca-green">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-xs sm:text-sm leading-relaxed text-andean-black">
                  {forgotMessage}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onChangeView('login')}
                className="w-full min-h-[44px] bg-andean-black text-wool-cream text-xs font-heading font-semibold uppercase tracking-[0.16em] rounded-sm hover:bg-inca-gold hover:text-andean-black transition-colors"
              >
                Regresar a iniciar sesión
              </button>
            </div>
          ) : (
            <form onSubmit={handleForgotSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor={`${idPrefix}-forgot-email`}
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-andean-black/85 mb-1.5"
                >
                  Correo electrónico
                </label>
                <input
                  ref={initialFocusRef}
                  id={`${idPrefix}-forgot-email`}
                  type="email"
                  autoComplete="email"
                  required
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="nombre@correo.com"
                  className="w-full min-h-[46px] px-3.5 py-2.5 bg-white border border-warm-stone rounded-sm text-sm text-andean-black placeholder:text-stone-400 focus:outline-none focus:border-andean-black focus:ring-1 focus:ring-andean-black transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-[48px] px-6 py-3 bg-andean-black text-wool-cream text-xs font-heading font-semibold uppercase tracking-[0.16em] rounded-sm hover:bg-inca-gold hover:text-andean-black transition-all flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    Enviando solicitud...
                  </>
                ) : (
                  'Enviar instrucciones'
                )}
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  )
}
