import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

export const SESSION_COOKIE_NAME = 'aramayus_session'

export interface AuthRequest extends Request {
  user?: { id: string; role: string; email: string }
}

function extractCookie(cookieHeader: string | undefined, name: string): string | null {
  if (!cookieHeader) return null
  const pairs = cookieHeader.split(';')
  for (const pair of pairs) {
    const idx = pair.indexOf('=')
    if (idx === -1) continue
    const key = pair.slice(0, idx).trim()
    if (key === name) {
      return decodeURIComponent(pair.slice(idx + 1).trim())
    }
  }
  return null
}

export function authenticate(req: AuthRequest, res: Response, next: NextFunction) {
  const bearerToken = req.headers.authorization?.startsWith('Bearer ')
    ? req.headers.authorization.slice(7).trim()
    : null
  const cookieToken = extractCookie(req.headers.cookie, SESSION_COOKIE_NAME)
  const token = bearerToken || cookieToken

  if (!token) return res.status(401).json({ message: 'Token requerido' })

  if (process.env.NODE_ENV === 'development' && token === 'mock-token-dev') {
    req.user = { id: 'mock-admin-001', role: 'admin', email: 'admin@aramayus.com' }
    return next()
  }

  try {
    const secret = process.env.JWT_SECRET
    if (!secret) {
      return res.status(500).json({ message: 'Configuración de autenticación incompleta' })
    }
    req.user = jwt.verify(token, secret) as AuthRequest['user']
    next()
  } catch {
    res.status(401).json({ message: 'Token inválido o expirado' })
  }
}

export function requireAdmin(req: AuthRequest, res: Response, next: NextFunction) {
  if (req.user?.role !== 'admin') return res.status(403).json({ message: 'Acceso denegado' })
  next()
}
