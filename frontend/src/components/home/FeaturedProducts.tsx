'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ProductCard } from '@components/shared/ProductCard'
import { PRODUCTS } from '@/data/products'

export function FeaturedProducts() {
  return (
    <section
      aria-labelledby="featured-heading"
      className="py-16 lg:py-20 bg-wool-cream"
    >
      <div className="container-aramayus">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="section-eyebrow">Colección Oficial Aramayus Art</p>
            <h2
              id="featured-heading"
              className="heading-section font-display text-andean-black"
            >
              Nuestras Cinco Prendas Exclusivas
            </h2>
            <p className="text-sm sm:text-base text-stone-600 mt-2 max-w-2xl">
              Cada pieza combina la nobleza de la fibra de alpaca peruana con
              diseño atemporal e iconografía andina.
            </p>
          </div>
          <Link
            href="/catalogo"
            className="btn-outline-dark self-start md:self-auto whitespace-nowrap"
          >
            Explorar catálogo
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Cuadrícula equilibrada de 1 -> 2 -> 3 -> 5 columnas para las 5 prendas exactas */}
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-5">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
