import type { Metadata } from 'next'
import { PromoBanner } from '@components/home/PromoBanner'
import { HeroSlider } from '@components/home/HeroSlider'
import { AndeanDivider } from '@components/shared/AndeanDivider'
import { FeaturedProducts } from '@components/home/FeaturedProducts'
import { CategoriesGrid } from '@components/home/CategoriesGrid'
import { BrandStoryPreview } from '@components/home/BrandStoryPreview'
import { VirtualTryOnBanner } from '@components/home/VirtualTryOnBanner'
import { Testimonials } from '@components/home/Testimonials'
import { NewsletterBanner } from '@components/home/NewsletterBanner'
import { ENABLE_VIRTUAL_TRY_ON } from '@/config/features'

export const metadata: Metadata = {
  title: 'Aramayus Art — Textil Artesanal Andino en Fibra de Alpaca',
  description:
    'ARAMAYUS: el arte de los Andes tejido en cada creación. Descubre chompas, ruanas jacquard y accesorios artesanales elaborados en fibra de alpaca peruana.',
  alternates: { canonical: '/' },
}

export default function HomePage() {
  return (
    <>
      <PromoBanner />
      <HeroSlider />
      <AndeanDivider />
      <FeaturedProducts />
      <AndeanDivider />
      <CategoriesGrid />
      <AndeanDivider />
      <BrandStoryPreview />
      {ENABLE_VIRTUAL_TRY_ON && (
        <>
          <AndeanDivider />
          <VirtualTryOnBanner />
        </>
      )}
      <AndeanDivider />
      <Testimonials />
      <NewsletterBanner />
    </>
  )
}
