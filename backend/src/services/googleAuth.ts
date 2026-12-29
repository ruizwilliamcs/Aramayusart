import crypto from 'crypto'
import jwt, { type JwtPayload } from 'jsonwebtoken'

const GOOGLE_JWKS_URL = 'https://www.googleapis.com/oauth2/v3/certs'
const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token'
const VALID_ISSUERS = new Set(['https://accounts.google.com', 'accounts.google.com'])

interface GoogleJwk {
  kid: string
  kty: string
  alg?: string
  use?: string
  n: string
  e: string
}

export interface VerifiedGoogleIdentity {
  googleId: string
  email: string
  emailVerified: boolean
  name: string
  givenName?: string
  familyName?: string
  picture?: string
}

interface JwksCache {
  keys: GoogleJwk[]
  expiresAt: number
}

let jwksCache: JwksCache | null = null

export function getGoogleClientId(): string {
  return (
    process.env.GOOGLE_CLIENT_ID ||
    process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ||
    ''
  ).trim()
}

export function getGoogleClientSecret(): string {
  return (process.env.GOOGLE_CLIENT_SECRET || '').trim()
}

export function isGoogleClientConfigured(): boolean {
  return Boolean(getGoogleClientId())
}

export function isGoogleCodeFlowConfigured(): boolean {
  return Boolean(getGoogleClientId() && getGoogleClientSecret())
}

async function fetchGoogleJwks(forceRefresh = false): Promise<GoogleJwk[]> {
  if (!forceRefresh && jwksCache && Date.now() < jwksCache.expiresAt) {
    return jwksCache.keys
  }

  const response = await fetch(GOOGLE_JWKS_URL, {
    headers: { Accept: 'application/json' },
  })

  if (!response.ok) {
    throw new Error('No se pudieron obtener las llaves públicas de Google (JWKS).')
  }

  const data = (await response.json()) as { keys?: GoogleJwk[] }
  if (!Array.isArray(data.keys) || data.keys.length === 0) {
    throw new Error('Respuesta JWKS de Google inválida.')
  }

  const cacheControl = response.headers.get('cache-control') || ''
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/i)
  const ttlSeconds = maxAgeMatch ? Math.min(Number(maxAgeMatch[1]), 86400) : 3600

  jwksCache = {
    keys: data.keys,
    expiresAt: Date.now() + ttlSeconds * 1000,
  }

  return data.keys
}

/**
 * Verifica criptográficamente un ID Token de Google (OpenID Connect)
 * usando las llaves públicas oficiales JWKS de Google (RS256).
 */
export async function verifyGoogleIdToken(
  idToken: string,
): Promise<VerifiedGoogleIdentity> {
  const clientId = getGoogleClientId()
  if (!clientId) {
    const err = new Error(
      'Google OAuth no está configurado en el servidor (falta GOOGLE_CLIENT_ID).',
    ) as Error & { code?: string }
    err.code = 'GOOGLE_NOT_CONFIGURED'
    throw err
  }

  const decodedComplete = jwt.decode(idToken, { complete: true })
  if (
    !decodedComplete ||
    typeof decodedComplete === 'string' ||
    !decodedComplete.header?.kid ||
    decodedComplete.header.alg !== 'RS256'
  ) {
    const err = new Error('Token de Google inválido.') as Error & { code?: string }
    err.code = 'INVALID_GOOGLE_TOKEN'
    throw err
  }

  const { kid } = decodedComplete.header
  let keys = await fetchGoogleJwks(false)
  let jwk = keys.find((k) => k.kid === kid)

  // Si rotaron llaves de Google, refrescar caché una vez
  if (!jwk) {
    keys = await fetchGoogleJwks(true)
    jwk = keys.find((k) => k.kid === kid)
  }

  if (!jwk) {
    const err = new Error('No se encontró la clave pública de firma de Google.') as Error & {
      code?: string
    }
    err.code = 'INVALID_GOOGLE_TOKEN'
    throw err
  }

  const publicKey = crypto.createPublicKey({
    key: jwk as unknown as crypto.JsonWebKey,
    format: 'jwk',
  })

  const payload = jwt.verify(idToken, publicKey, {
    algorithms: ['RS256'],
    audience: clientId,
  }) as JwtPayload

  if (!payload || typeof payload !== 'object') {
    throw new Error('Payload del token de Google inválido.')
  }

  if (!payload.iss || !VALID_ISSUERS.has(String(payload.iss))) {
    throw new Error('Emisor del token de Google no autorizado.')
  }

  const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : ''
  const googleId = typeof payload.sub === 'string' ? payload.sub.trim() : ''
  const emailVerified = payload.email_verified === true

  if (!googleId || !email) {
    throw new Error('El token de Google no incluye los datos mínimos requeridos.')
  }

  if (!emailVerified) {
    const err = new Error(
      'Tu cuenta de Google debe tener el correo electrónico verificado.',
    ) as Error & { code?: string }
    err.code = 'GOOGLE_EMAIL_NOT_VERIFIED'
    throw err
  }

  const givenName = typeof payload.given_name === 'string' ? payload.given_name.trim() : undefined
  const familyName = typeof payload.family_name === 'string' ? payload.family_name.trim() : undefined
  const fullName =
    (typeof payload.name === 'string' && payload.name.trim()) ||
    [givenName, familyName].filter(Boolean).join(' ') ||
    email.split('@')[0]

  return {
    googleId,
    email,
    emailVerified,
    name: fullName,
    givenName,
    familyName,
    picture: typeof payload.picture === 'string' ? payload.picture : undefined,
  }
}

/**
 * Intercambia un authorization code obtenido en el flujo popup de Google Identity Services
 * (`ux_mode: 'popup'`, `redirect_uri: 'postmessage'`) por tokens OIDC y valida el id_token.
 */
export async function exchangeGoogleAuthCode(
  code: string,
  redirectUri = 'postmessage',
): Promise<VerifiedGoogleIdentity> {
  const clientId = getGoogleClientId()
  const clientSecret = getGoogleClientSecret()

  if (!clientId || !clientSecret) {
    const err = new Error(
      'Google OAuth no está completamente configurado en el servidor (faltan GOOGLE_CLIENT_ID y/o GOOGLE_CLIENT_SECRET).',
    ) as Error & { code?: string }
    err.code = 'GOOGLE_NOT_CONFIGURED'
    throw err
  }

  const params = new URLSearchParams({
    code,
    client_id: clientId,
    client_secret: clientSecret,
    redirect_uri: redirectUri,
    grant_type: 'authorization_code',
  })

  const response = await fetch(GOOGLE_TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString(),
  })

  const data = (await response.json()) as {
    id_token?: string
    error?: string
    error_description?: string
  }

  if (!response.ok || !data.id_token) {
    const err = new Error(
      data.error_description || 'No se pudo validar el código de autorización con Google.',
    ) as Error & { code?: string }
    err.code = 'GOOGLE_CODE_EXCHANGE_FAILED'
    throw err
  }

  return verifyGoogleIdToken(data.id_token)
}
