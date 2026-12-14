import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PRODUCTS, getRelatedProducts } from '@/data/products'
import { findProductById } from '@/lib/productLookup'
import { ProductDetails } from '@components/product/ProductDetails'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aramayusart.com'

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ id: product.id }))
}

export function generateMetadata({
  params,
}: {
  params: { id: string }
}): Metadata {
  const product = findProductById(PRODUCTS, params.id)
  if (!product) {
    return {
      title: 'Prenda no encontrada — Aramayus Art',
    }
  }

  const title = `${product.name} (${product.material}) — Aramayus Art`
  const description =
    product.shortDescription || product.subtitle || product.description

  return {
    title,
    description,
    alternates: {
      canonical: `/producto/${product.id}`,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/producto/${product.id}`,
      siteName: 'Aramayus Art',
      locale: 'es_PE',
      type: 'website',
      images: product.gallery?.[0]
        ? [
            {
              url: product.gallery[0].src,
              width: product.gallery[0].width,
              height: product.gallery[0].height,
              alt: product.gallery[0].alt,
            },
          ]
        : undefined,
    },
  }
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = findProductById(PRODUCTS, params.id)

  if (!product) {
    notFound()
  }

  const relatedProducts = getRelatedProducts(product.id)

  // Schema.org Product basado exclusivamente en datos reales (sin calificaciones ni promociones ficticias)
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.sku || product.id,
    description: product.description,
    category: product.category,
    material: product.composition || product.material,
    image: product.images.map((src) => `${SITE_URL}${src}`),
    brand: {
      '@type': 'Brand',
      name: product.brand || 'Aramayus Art',
    },
    offers: {
      '@type': 'Offer',
      url: `${SITE_URL}/producto/${product.id}`,
      priceCurrency: product.currency || 'USD',
      price: product.price.toFixed(2),
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <ProductDetails product={product} relatedProducts={relatedProducts} />
    </>
  )
}
