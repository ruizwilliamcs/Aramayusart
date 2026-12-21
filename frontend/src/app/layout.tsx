import type { Metadata, Viewport } from 'next'
import { Amatic_SC, Montserrat } from 'next/font/google'
import '../styles/globals.css'
import { ConditionalShell } from '@components/layout/ConditionalShell'
import { Providers } from './providers'
import { Toaster } from 'react-hot-toast'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aramayusart.com'

/**
 * Sistema tipográfico global inspirado en Amano Yarns:
 * - Montserrat (variable WOFF2): fuente principal de toda la interfaz, encabezados
 *   comerciales, navegación, catálogo, precios, descripciones, botones y footer.
 * - Amatic SC (WOFF2 peso 700): fuente display artesanal para titulares editoriales
 *   de gran formato (banners principales y cabecera editorial).
 * Ambas se alojan localmente en tiempo de compilación vía next/font (licencia SIL OFL).
 */
const montserrat = Montserrat({
  subsets: ['latin', 'latin-ext'],
  style: ['normal', 'italic'],
  variable: '--font-montserrat',
  display: 'swap',
  preload: true,
  fallback: ['system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
})

const amaticSC = Amatic_SC({
  subsets: ['latin', 'latin-ext'],
  weight: ['700'],
  variable: '--font-amatic-sc',
  display: 'swap',
  preload: true,
  fallback: ['Montserrat', 'system-ui', 'sans-serif'],
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Aramayus Art — Textil Artesanal Andino en Fibra de Alpaca',
    template: '%s | Aramayus Art',
  },
  description:
    'ARAMAYUS: el arte de los Andes tejido en cada creación. Prendas artesanales peruanas en fina fibra de alpaca elaboradas en Cusco con identidad andina y moda consciente.',
  keywords: [
    'Aramayus Art',
    'ropa artesanal peruana',
    'textil andino',
    'baby alpaca',
    'chompa baby alpaca',
    'ruana jacquard',
    'tocapu',
    'artesanía cusco',
    'moda consciente',
  ],
  openGraph: {
    title: 'Aramayus Art — Textil Artesanal Andino',
    description:
      'Arte que viste, alma que perdura. Prendas artesanales en fibra de alpaca elaboradas en los Andes de Cusco, Perú.',
    url: SITE_URL,
    siteName: 'Aramayus Art',
    locale: 'es_PE',
    type: 'website',
    images: [
      {
        url: '/images/brand/hero-textil-andino.webp',
        width: 1080,
        height: 1080,
        alt: 'Aramayus Art — Textil Artesanal Andino',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1A0A00',
}

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Aramayus Art',
  url: SITE_URL,
  logo: `${SITE_URL}/images/brand/hero-textil-andino.webp`,
  description:
    'Marca artesanal cusqueña con más de 20 años transformando la noble fibra de alpaca de los Andes en prendas de arte textil y moda consciente.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Av. El Sol 123, Centro Histórico',
    addressLocality: 'Cusco',
    addressCountry: 'PE',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+51 984 000 000',
    email: 'hola@aramayusart.com',
    contactType: 'customer service',
    availableLanguage: ['Spanish', 'English'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${montserrat.variable} ${amaticSC.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_SCHEMA),
          }}
        />
        <Providers>
          <ConditionalShell>{children}</ConditionalShell>
          <Toaster position="bottom-right" />
        </Providers>
      </body>
    </html>
  )
}
