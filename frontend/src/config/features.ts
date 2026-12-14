/**
 * Configuración centralizada de Feature Flags — Aramayus Art
 *
 * Para reactivar el Probador Virtual temporalmente oculto:
 * 1. Cambia ENABLE_VIRTUAL_TRY_ON a `true` (o define NEXT_PUBLIC_ENABLE_VIRTUAL_TRY_ON=true en .env).
 * 2. Vuelve a compilar / reiniciar el servidor de Next.js.
 *
 * El código fuente del probador virtual (/app/probador, /app/modelo-360,
 * /components/probador/*, /components/home/VirtualTryOnBanner.tsx) se conserva íntegro
 * y no se carga en el bundle público mientras esta bandera sea `false`.
 */
export const ENABLE_VIRTUAL_TRY_ON: boolean =
  process.env.NEXT_PUBLIC_ENABLE_VIRTUAL_TRY_ON === 'true' ? true : false

export const FEATURE_FLAGS = {
  ENABLE_VIRTUAL_TRY_ON,
} as const
