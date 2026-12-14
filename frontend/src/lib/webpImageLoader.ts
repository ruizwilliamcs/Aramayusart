import type { ImageLoaderProps } from 'next/image'

/**
 * Custom responsive WebP loader para Aramayus Art.
 * Sirve directamente las variantes pre-optimizadas con Sharp (-480w.webp, -960w.webp y full .webp)
 * eliminando el cuello de botella de re-codificación en tiempo de ejecución.
 */
export default function webpImageLoader({ src, width }: ImageLoaderProps): string {
  if (!src.startsWith('/images/') || !src.endsWith('.webp')) {
    return src
  }

  if (src.endsWith('-480w.webp') || src.endsWith('-960w.webp')) {
    return src
  }

  const base = src.slice(0, -5)
  if (width <= 520) {
    return `${base}-480w.webp`
  }
  if (width <= 1040) {
    return `${base}-960w.webp`
  }
  return src
}
