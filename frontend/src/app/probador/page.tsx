import { notFound } from 'next/navigation'
import dynamic from 'next/dynamic'
import { ENABLE_VIRTUAL_TRY_ON } from '@/config/features'

const ProbadorClient = dynamic(
  () =>
    import('@components/probador/ProbadorClient').then(
      (mod) => mod.ProbadorClient,
    ),
  { ssr: false },
)

/**
 * Ruta /probador temporalmente deshabilitada mediante ENABLE_VIRTUAL_TRY_ON.
 * Mientras el flag sea `false`, bloquea el acceso público directo y evita cargar
 * el código pesado de Three.js / React Three Fiber.
 */
export default function ProbadorPage() {
  if (!ENABLE_VIRTUAL_TRY_ON) {
    notFound()
  }

  return <ProbadorClient />
}
