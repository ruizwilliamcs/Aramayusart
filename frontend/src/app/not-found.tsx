import Link from 'next/link'
import { ArrowLeft, ShoppingBag } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-wool-cream px-4 py-16">
      <div className="max-w-lg text-center space-y-5 bg-white border border-warm-stone rounded-sm p-8 sm:p-12 shadow-sm">
        <p className="section-eyebrow">Página no disponible</p>
        <h1 className="font-heading text-4xl sm:text-5xl text-andean-black">
          No encontramos esta sección
        </h1>
        <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
          Es posible que la ruta solicitada no exista o se encuentre
          temporalmente deshabilitada. Te invitamos a explorar nuestra colección
          oficial de cinco prendas tejidas en alpaca peruana.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link href="/catalogo" className="btn-primary">
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            Ver catálogo
          </Link>
          <Link href="/" className="btn-outline-dark">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Volver al inicio
          </Link>
        </div>
      </div>
    </section>
  )
}
