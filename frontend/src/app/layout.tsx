import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import '../styles/globals.css'
import { ConditionalShell } from '@components/layout/ConditionalShell'
import { Providers } from './providers'
import { Toaster } from 'react-hot-toast'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aramayusart.com'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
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
    <html lang="es" className={`${playfair.variable} ${inter.variable}`}>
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
