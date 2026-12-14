/** @type {import('next').NextConfig} */
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

const nextConfig = {
  compress: true,
  poweredByHeader: false,
  images: {
    loader: 'custom',
    loaderFile: './src/lib/webpImageLoader.ts',
    remotePatterns: [
      { protocol: 'http', hostname: 'localhost' },
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'lpjixasyjxcvyljsepiq.supabase.co' },
    ],
    deviceSizes: [360, 480, 640, 768, 960, 1024, 1280, 1536, 1920, 2560],
    imageSizes: [64, 96, 128, 256, 384, 480],
  },
  experimental: {
    optimizeCss: true,
  },
  async headers() {
    return [
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },
  async rewrites() {
    return [
      {
        source: '/uploads/:path*',
        destination: 'http://localhost:4000/uploads/:path*',
      },
    ]
  },
}

module.exports = withBundleAnalyzer(nextConfig)
