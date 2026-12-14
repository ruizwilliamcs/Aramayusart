import type { MetadataRoute } from 'next'
import { PRODUCTS } from '@/data/products'
import { ENABLE_VIRTUAL_TRY_ON } from '@/config/features'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aramayusart.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/catalogo`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/nosotros`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contacto`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/politica-de-privacidad`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terminos-y-condiciones`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]

  if (ENABLE_VIRTUAL_TRY_ON) {
    staticRoutes.push({
      url: `${SITE_URL}/probador`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6,
    })
  }

  // Solo las 5 prendas oficiales activas
  const productRoutes: MetadataRoute.Sitemap = PRODUCTS.filter(
    (p) => p.active,
  ).map((product) => ({
    url: `${SITE_URL}/producto/${product.id}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.85,
  }))

  return [...staticRoutes, ...productRoutes]
}
