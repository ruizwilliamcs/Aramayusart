-- ============================================================
--  ARAMAYUS ART — Migración 002 (no destructiva)
--  1) Soporte OAuth 2.0 / OpenID Connect con Google en users
--  2) Control individual de promociones en products
-- ============================================================

-- 1. Columnas OAuth / Google Identity en users
ALTER TABLE users
  ADD COLUMN IF NOT EXISTS google_id VARCHAR(255),
  ADD COLUMN IF NOT EXISTS auth_provider VARCHAR(30) NOT NULL DEFAULT 'local',
  ADD COLUMN IF NOT EXISTS email_verified BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS avatar_url TEXT;

-- Permitir usuarios creados únicamente vía Google OAuth (sin contraseña local)
ALTER TABLE users
  ALTER COLUMN password_hash DROP NOT NULL;

-- Índice único parcial para google_id (evita duplicados sin bloquear filas NULL)
CREATE UNIQUE INDEX IF NOT EXISTS idx_users_google_id_unique
  ON users(google_id)
  WHERE google_id IS NOT NULL;

-- Índice case-insensitive sobre email para prevenir cuentas duplicadas por mayúsculas/minúsculas
CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email_lower_unique
  ON users(LOWER(email));

-- 2. Control individual de promociones en products
ALTER TABLE products
  ADD COLUMN IF NOT EXISTS discount_enabled BOOLEAN NOT NULL DEFAULT false;
