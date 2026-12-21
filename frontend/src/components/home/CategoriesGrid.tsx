import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { PRODUCTS } from '@/data/products'

const CATEGORY_CARDS = [
  {
    name: 'Chompas',
    subtitle: '100% Baby Alpaca tejida manualmente',
    image: '/images/products/chompa-mod-milano/01-principal.webp',
    alt: 'Categoría Chompas — Chompa Mod Milano en 100% Baby Alpaca',
  },
  {
    name: 'Ruanas',
    subtitle: 'Punto jacquard inspirado en tocapus y flores',
    image: '/images/products/ruana-mod-tocapu-tierra/01-principal.webp',
    alt: 'Categoría Ruanas — Ruana Mod Tocapu Tierra en 100% Baby Alpaca',
  },
  {
    name: 'Accesorios',
    subtitle: 'Gorras doble cara en punto trenzas Baby Alpaca',
    image: '/images/products/gorra-doble-cara/01-principal.webp',
    alt: 'Categoría Accesorios — Gorra Doble Cara en 100% Baby Alpaca',
  },
] as const

export function CategoriesGrid() {
  return (
    <section
      aria-labelledby="categories-heading"
      className="py-16 lg:py-20 bg-warm-mid"
    >
      <div className="container-aramayus">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="section-eyebrow">Explora por categoría</p>
          <h2
            id="categories-heading"
            className="heading-section font-heading text-andean-black"
          >
            Líneas de Colección
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATEGORY_CARDS.map((cat) => {
            const count = PRODUCTS.filter((p) => p.category === cat.name).length
            return (
              <Link
                key={cat.name}
                href={`/catalogo?category=${encodeURIComponent(cat.name)}`}
                className="group relative aspect-[4/5] sm:aspect-[3/4] rounded-sm overflow-hidden bg-andean-black shadow-md border border-warm-stone/60"
              >
                <Image
                  src={cat.image}
                  alt={cat.alt}
                  fill
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 768px) 95vw, 32vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-andean-black/90 via-andean-black/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-inca-gold mb-1">
                      {count} {count === 1 ? 'prenda' : 'prendas'}
                    </p>
                    <h3 className="font-heading text-2xl sm:text-3xl text-wool-cream mb-1">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-wool-cream/75 leading-relaxed">
                      {cat.subtitle}
                    </p>
                  </div>
                  <span className="w-10 h-10 rounded-full bg-inca-gold text-andean-black flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
