import type { Metadata } from 'next'
import { Suspense } from 'react'
import { ProductGrid } from '@components/catalog/ProductGrid'
import { CatalogHeader } from '@components/catalog/CatalogHeader'
import { AndeanDivider } from '@components/shared/AndeanDivider'
import { ProductGridSkeleton } from '@components/shared/SkeletonLoader'

export const metadata: Metadata = {
  title: 'Catálogo Oficial de Prendas de Alpaca — Aramayus Art',
  description:
    'Descubre el catálogo oficial de Aramayus Art: Chompa Mod Milano, Ruana Mod Luna, Ruana Mod Tocapu, Ruana Mod Tocapu Tierra y Gorra Doble Cara en fibra de alpaca peruana.',
  alternates: { canonical: '/catalogo' },
}

export default function CatalogoPage() {
  return (
    <div className="bg-wool-cream min-h-screen">
      <CatalogHeader />
      <AndeanDivider />
      <Suspense
        fallback={
          <div className="container-aramayus py-10">
            <ProductGridSkeleton count={5} />
          </div>
        }
      >
        <ProductGrid />
      </Suspense>
    </div>
  )
}
