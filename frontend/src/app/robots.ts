import type { MetadataRoute } from 'next'
import { ENABLE_VIRTUAL_TRY_ON } from '@/config/features'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aramayusart.com'

export default function robots(): MetadataRoute.Robots {
  const disallow = ['/admin/', '/auth/', '/cuenta/', '/checkout', '/carrito']
  if (!ENABLE_VIRTUAL_TRY_ON) {
    disallow.push('/probador', '/modelo-360')
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow,
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
