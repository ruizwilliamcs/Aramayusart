import { notFound } from 'next/navigation'
import dynamic from 'next/dynamic'
import { ENABLE_VIRTUAL_TRY_ON } from '@/config/features'

const Viewer360 = dynamic(
  () => import('@components/product/Viewer360').then((mod) => mod.Viewer360),
  {
    ssr: false,
    loading: () => (
      <div className="aspect-[3/4] bg-gray-100 flex items-center justify-center animate-pulse">
        Cargando visor 360...
      </div>
    ),
  },
)

export const metadata = {
  title: 'Vista 360° — Aramayus Art',
  description:
    'Explora las prendas en 360°. Arrastra para girar y observar cada ángulo.',
}

export default function Modelo360Page() {
  if (!ENABLE_VIRTUAL_TRY_ON) {
    notFound()
  }

  return (
    <section className="min-h-screen bg-wool-cream pt-16 pb-16">
      <div className="container-editorial">
        <div className="mb-10 text-center">
          <p className="text-xs text-inca-gold-dark tracking-[0.25em] uppercase mb-2 font-medium">
            Visor interactivo
          </p>
          <h1 className="font-heading text-4xl md:text-5xl text-andean-black mb-3">
            Vista 360°
          </h1>
          <p className="text-stone-500 text-sm max-w-md mx-auto">
            Mantén presionado y arrastra horizontalmente para girar y observar
            la prenda desde todos los ángulos.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 items-start">
          <div className="w-full lg:w-[60%]">
            <Viewer360
              videoSrc="/images/products/Milano Camel/rotacion-360.mp4"
              fullRotationPx={500}
              aspectRatio="aspect-[3/4]"
            />
          </div>
          <div className="w-full lg:w-[40%] space-y-6 lg:pt-4">
            <a href="/catalogo" className="btn-primary w-full text-center">
              Ver catálogo completo
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
