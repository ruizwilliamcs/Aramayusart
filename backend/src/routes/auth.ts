import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import {
  login,
  register,
  me,
  refreshToken,
  logout,
  googleAuth,
  googleStatus,
  linkGoogleAccount,
  forgotPassword,
} from '../controllers/authController'
import { authenticate } from '../middleware/auth'

const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: 'Demasiados intentos de autenticación. Intenta nuevamente en unos minutos.',
  },
})

const router = Router()

router.post('/login',           authRateLimiter, login)
router.post('/register',        authRateLimiter, register)
router.post('/google',          authRateLimiter, googleAuth)
router.get('/google/status',    googleStatus)
router.post('/google/link',     authRateLimiter, authenticate, linkGoogleAccount)
router.post('/forgot-password', authRateLimiter, forgotPassword)
router.post('/logout',          logout)
router.get('/me',               authenticate, me)
router.post('/refresh',         refreshToken)

export default router
