import { Request, Response } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { randomUUID } from 'crypto'
import { z } from 'zod'
import { db } from '../config/database'
import { SESSION_COOKIE_NAME, type AuthRequest } from '../middleware/auth'
import {
  exchangeGoogleAuthCode,
  isGoogleClientConfigured,
  isGoogleCodeFlowConfigured,
  verifyGoogleIdToken,
  type VerifiedGoogleIdentity,
} from '../services/googleAuth'

const SESSION_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000

const loginSchema = z.object({
  email: z.string().trim().email('Ingresa un correo electrónico válido.').max(150),
  password: z.string().min(1, 'Ingresa tu contraseña.').max(128),
})

const registerSchema = z.object({
  name: z.string().trim().min(2, 'Ingresa tu nombre completo.').max(120),
  email: z.string().trim().email('Ingresa un correo electrónico válido.').max(150),
  password: z
    .string()
    .min(8, 'La contraseña debe tener al menos 8 caracteres.')
    .max(128, 'La contraseña es demasiado larga.'),
  phone: z
    .string()
    .trim()
    .max(25)
    .optional()
    .or(z.literal('')),
})

const googleAuthSchema = z
  .object({
    credential: z.string().min(20).optional(),
    code: z.string().min(10).optional(),
    redirectUri: z.string().max(300).optional(),
  })
  .refine((data) => Boolean(data.credential || data.code), {
    message: 'Se requiere un token o código de autorización de Google.',
  })

const forgotPasswordSchema = z.object({
  email: z.string().trim().email('Ingresa un correo electrónico válido.').max(150),
})

function sanitizeText(value: string): string {
  return value.replace(/[<>]/g, '').trim()
}

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET
  if (!secret) {
    throw new Error('JWT_SECRET no configurado en variables de entorno.')
  }
  return secret
}

const signToken = (id: string, role: string, email: string) =>
  jwt.sign({ id, role, email }, getJwtSecret(), {
    expiresIn: (process.env.JWT_EXPIRES_IN || '7d') as any,
  })

function setSessionCookie(res: Response, token: string) {
  const isProd = process.env.NODE_ENV === 'production'
  res.cookie(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE_MS,
  })
}

function clearSessionCookie(res: Response) {
  const isProd = process.env.NODE_ENV === 'production'
  res.clearCookie(SESSION_COOKIE_NAME, {
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax',
    path: '/',
  })
}

function serializePublicUser(user: any) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone || undefined,
    role: user.role,
    authProvider: user.auth_provider || 'local',
    emailVerified: Boolean(user.email_verified),
    avatarUrl: user.avatar_url || undefined,
    addresses: [],
    createdAt: user.created_at || new Date().toISOString(),
  }
}

export async function login(req: Request, res: Response) {
  try {
    const parsed = loginSchema.safeParse(req.body)
    if (!parsed.success) {
      return res.status(400).json({
        message: parsed.error.issues[0]?.message || 'Datos de acceso inválidos.',
      })
    }

    const normalizedEmail = parsed.data.email.toLowerCase()
    const user = (await db('users')
      .whereRaw('LOWER(email) = ?', [normalizedEmail])
      .first()) as any

    if (!user) {
      return res.status(401).json({ message: 'Correo o contraseña incorrectos.' })
    }

    if (!user.password_hash) {
      return res.status(401).json({
        code: 'GOOGLE_ACCOUNT_ONLY',
        message:
          'Esta cuenta fue creada con Google. Selecciona «Continuar con Google» para iniciar sesión.',
      })
    }

    const passwordMatches = await bcrypt.compare(parsed.data.password, user.password_hash)
    if (!passwordMatches) {
      return res.status(401).json({ message: 'Correo o contraseña incorrectos.' })
    }

    const token = signToken(user.id, user.role, user.email)
    setSessionCookie(res, token)

    res.json({
      token,
      user: serializePublicUser(user),
    })
  } catch (err) {
    console.error('[authController.login]', err)
    res.status(500).json({ message: 'No se pudo iniciar sesión en este momento.' })
  }
}

export async function register(req: Request, res: Response) {
  try {
    const parsed = registerSchema.safeParse(req.body)
    if (!parsed.success) {
      return res.status(400).json({
        message: parsed.error.issues[0]?.message || 'Revisa los datos ingresados.',
      })
    }

    const normalizedEmail = parsed.data.email.toLowerCase()
    const safeName = sanitizeText(parsed.data.name)
    const safePhone = parsed.data.phone ? sanitizeText(parsed.data.phone) : null

    const exists = await db('users')
      .whereRaw('LOWER(email) = ?', [normalizedEmail])
      .first()

    if (exists) {
      return res.status(409).json({
        code: 'EMAIL_ALREADY_REGISTERED',
        message: 'Ya existe una cuenta registrada con este correo electrónico.',
      })
    }

    const hash = await bcrypt.hash(parsed.data.password, 12)
    const id = randomUUID()

    await db('users').insert({
      id,
      name: safeName,
      email: normalizedEmail,
      password_hash: hash,
      phone: safePhone,
      auth_provider: 'local',
      email_verified: false,
      role: 'customer',
    })

    const user = (await db('users')
      .select('id', 'name', 'email', 'phone', 'role', 'auth_provider', 'email_verified', 'avatar_url', 'created_at')
      .where({ id })
      .first()) as any

    const token = signToken(user.id, user.role, user.email)
    setSessionCookie(res, token)

    res.status(201).json({
      token,
      user: serializePublicUser(user),
    })
  } catch (err) {
    console.error('[authController.register]', err)
    res.status(500).json({ message: 'No se pudo completar el registro en este momento.' })
  }
}

export async function googleStatus(_req: Request, res: Response) {
  res.json({
    configured: isGoogleClientConfigured(),
    codeFlowConfigured: isGoogleCodeFlowConfigured(),
  })
}

async function resolveGoogleIdentity(body: {
  credential?: string
  code?: string
  redirectUri?: string
}): Promise<VerifiedGoogleIdentity> {
  if (body.credential) {
    return verifyGoogleIdToken(body.credential)
  }
  return exchangeGoogleAuthCode(body.code!, body.redirectUri || 'postmessage')
}

export async function googleAuth(req: Request, res: Response) {
  try {
    const parsed = googleAuthSchema.safeParse(req.body)
    if (!parsed.success) {
      return res.status(400).json({
        message: parsed.error.issues[0]?.message || 'Solicitud de Google inválida.',
      })
    }

    const identity = await resolveGoogleIdentity(parsed.data)

    // 1. Buscar primero por google_id verificado
    let user = (await db('users')
      .where({ google_id: identity.googleId })
      .first()) as any

    let isNewUser = false

    if (!user) {
      // 2. Comprobar si existe una cuenta previa con el mismo correo
      const existingByEmail = (await db('users')
        .whereRaw('LOWER(email) = ?', [identity.email])
        .first()) as any

      if (existingByEmail) {
        // Seguridad: NO vincular automáticamente una cuenta local sin verificar propiedad previa
        return res.status(409).json({
          code: 'ACCOUNT_LINK_REQUIRED',
          message:
            'Ya existe una cuenta registrada con este correo electrónico. Inicia sesión con tu contraseña para verificar tu identidad y vincular tu cuenta de Google de forma segura.',
        })
      }

      // 3. Crear usuario nuevo con proveedor Google
      const id = randomUUID()
      await db('users').insert({
        id,
        name: sanitizeText(identity.name),
        email: identity.email,
        password_hash: null,
        google_id: identity.googleId,
        auth_provider: 'google',
        email_verified: true,
        avatar_url: identity.picture || null,
        role: 'customer',
      })

      user = await db('users').where({ id }).first()
      isNewUser = true
    } else if (identity.picture && user.avatar_url !== identity.picture) {
      await db('users')
        .where({ id: user.id })
        .update({ avatar_url: identity.picture, email_verified: true })
      user.avatar_url = identity.picture
    }

    const token = signToken(user.id, user.role, user.email)
    setSessionCookie(res, token)

    res.status(isNewUser ? 201 : 200).json({
      token,
      isNewUser,
      user: serializePublicUser(user),
    })
  } catch (err: any) {
    console.error('[authController.googleAuth]', err)
    if (err?.code === 'GOOGLE_NOT_CONFIGURED') {
      return res.status(503).json({
        code: 'GOOGLE_NOT_CONFIGURED',
        message:
          'El inicio de sesión con Google requiere configurar las credenciales OAuth en el servidor.',
      })
    }
    if (err?.code === 'GOOGLE_EMAIL_NOT_VERIFIED') {
      return res.status(403).json({
        code: 'GOOGLE_EMAIL_NOT_VERIFIED',
        message: err.message,
      })
    }
    if (
      err?.code === 'INVALID_GOOGLE_TOKEN' ||
      err?.code === 'GOOGLE_CODE_EXCHANGE_FAILED'
    ) {
      return res.status(401).json({
        code: err.code,
        message: 'No se pudo verificar la identidad con Google. Intenta nuevamente.',
      })
    }
    res.status(500).json({
      message: 'Ocurrió un error al autenticar con Google.',
    })
  }
}

/**
 * Vinculación explícita y segura: solo un usuario YA autenticado con su sesión válida
 * puede vincular su propia cuenta de Google verificando que ambos correos coincidan.
 */
export async function linkGoogleAccount(req: AuthRequest, res: Response) {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ message: 'Debes iniciar sesión primero.' })
    }

    const parsed = googleAuthSchema.safeParse(req.body)
    if (!parsed.success) {
      return res.status(400).json({
        message: parsed.error.issues[0]?.message || 'Solicitud de vinculación inválida.',
      })
    }

    const identity = await resolveGoogleIdentity(parsed.data)

    const currentUser = (await db('users').where({ id: req.user.id }).first()) as any
    if (!currentUser) {
      return res.status(404).json({ message: 'Usuario no encontrado.' })
    }

    if (currentUser.email.toLowerCase() !== identity.email) {
      return res.status(403).json({
        message:
          'El correo de Google debe coincidir con el correo de tu cuenta actual para completar la vinculación.',
      })
    }

    const conflictGoogle = await db('users')
      .where({ google_id: identity.googleId })
      .whereNot({ id: currentUser.id })
      .first()

    if (conflictGoogle) {
      return res.status(409).json({
        message: 'Esta cuenta de Google ya está vinculada a otro usuario.',
      })
    }

    const nextProvider = currentUser.password_hash ? 'local+google' : 'google'
    await db('users').where({ id: currentUser.id }).update({
      google_id: identity.googleId,
      auth_provider: nextProvider,
      email_verified: true,
      avatar_url: identity.picture || currentUser.avatar_url || null,
    })

    const updated = await db('users').where({ id: currentUser.id }).first()
    res.json({
      message: 'Cuenta de Google vinculada correctamente.',
      user: serializePublicUser(updated),
    })
  } catch (err: any) {
    console.error('[authController.linkGoogleAccount]', err)
    res.status(400).json({
      message: err?.message || 'No se pudo vincular la cuenta de Google.',
    })
  }
}

export async function forgotPassword(req: Request, res: Response) {
  const parsed = forgotPasswordSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({
      message: parsed.error.issues[0]?.message || 'Ingresa un correo electrónico válido.',
    })
  }

  // Respuesta genérica para no revelar si el correo existe (prevención de enumeración de usuarios)
  res.json({
    message:
      'Si el correo electrónico está asociado a una cuenta de Aramayus Art, recibirás instrucciones para restablecer tu contraseña.',
  })
}

export async function logout(_req: Request, res: Response) {
  clearSessionCookie(res)
  res.json({ message: 'Sesión cerrada correctamente.' })
}

export async function me(req: AuthRequest, res: Response) {
  try {
    const user = await db('users')
      .select('id', 'name', 'email', 'phone', 'role', 'auth_provider', 'email_verified', 'avatar_url', 'created_at')
      .where({ id: req.user?.id })
      .first()
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' })
    res.json(serializePublicUser(user))
  } catch {
    res.status(500).json({ message: 'Error del servidor' })
  }
}

export async function refreshToken(req: Request, res: Response) {
  try {
    const { token } = req.body
    if (!token || typeof token !== 'string') {
      return res.status(400).json({ message: 'Token requerido' })
    }
    const decoded = jwt.verify(token, getJwtSecret()) as any
    const newToken = signToken(decoded.id, decoded.role, decoded.email)
    setSessionCookie(res, newToken)
    res.json({ token: newToken })
  } catch {
    res.status(401).json({ message: 'Token inválido' })
  }
}
