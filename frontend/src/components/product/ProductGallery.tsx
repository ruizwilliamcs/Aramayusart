'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import Image from 'next/image'
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  X,
  Maximize2,
} from 'lucide-react'
import type { ProductImage } from '@/types/product'

interface ProductGalleryProps {
  productName: string
  images: ProductImage[]
  badge?: string
}

export function ProductGallery({
  productName,
  images,
  badge,
}: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [zoomActive, setZoomActive] = useState(false)
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 })
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxZoomed, setLightboxZoomed] = useState(false)

  const touchStartX = useRef<number | null>(null)
  const total = images.length

  const goPrev = useCallback(() => {
    setActiveIndex((idx) => (idx - 1 + total) % total)
    setLightboxZoomed(false)
  }, [total])

  const goNext = useCallback(() => {
    setActiveIndex((idx) => (idx + 1) % total)
    setLightboxZoomed(false)
  }, [total])

  useEffect(() => {
    if (!lightboxOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false)
        setLightboxZoomed(false)
      } else if (e.key === 'ArrowLeft') {
        goPrev()
      } else if (e.key === 'ArrowRight') {
        goNext()
      }
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [lightboxOpen, goPrev, goNext])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setZoomOrigin({ x, y })
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const diff = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(diff) > 45 && total > 1) {
      if (diff > 0) goPrev()
      else goNext()
    }
    touchStartX.current = null
  }

  const current = images[activeIndex] ?? images[0]

  return (
    <div className="flex flex-col-reverse sm:flex-row gap-3 sm:gap-4 w-full">
      {/* Miniaturas: barra horizontal en móvil, columna vertical en sm+ */}
      {total > 1 && (
        <div
          className="flex sm:flex-col gap-2.5 overflow-x-auto sm:overflow-y-auto sm:max-h-[640px] pb-1 sm:pb-0 sm:w-20 md:w-24 flex-shrink-0"
          role="tablist"
          aria-label={`Miniaturas de ${productName}`}
        >
          {images.map((img, i) => {
            const active = i === activeIndex
            return (
              <button
                key={img.src}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Ver fotografía ${i + 1} de ${total}`}
                onClick={() => setActiveIndex(i)}
                className={`relative w-16 sm:w-full aspect-[3/4] flex-shrink-0 rounded-sm overflow-hidden border-2 bg-wool-cream transition-all ${
                  active
                    ? 'border-inca-gold ring-1 ring-inca-gold'
                    : 'border-transparent opacity-70 hover:opacity-100 hover:border-warm-stone'
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  loading="lazy"
                  decoding="async"
                  sizes="96px"
                  className="object-cover object-top"
                />
              </button>
            )
          })}
        </div>
      )}

      {/* Visor Principal con zoom táctil/hover y carrusel */}
      <div className="flex-1 min-w-0 space-y-3">
        <div
          className="relative aspect-[3/4] w-full max-h-[720px] rounded-sm overflow-hidden bg-white border border-warm-stone/80 shadow-sm select-none group"
          onMouseEnter={() => setZoomActive(true)}
          onMouseLeave={() => setZoomActive(false)}
          onMouseMove={handleMouseMove}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <Image
            src={current.src}
            alt={current.alt}
            fill
            priority={activeIndex === 0}
            loading={activeIndex === 0 ? undefined : 'lazy'}
            decoding="async"
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover object-top transition-transform duration-200 ease-out"
            style={
              zoomActive
                ? {
                    transform: 'scale(1.85)',
                    transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                  }
                : undefined
            }
          />

          {/* Etiqueta de fibra / colección */}
          {badge && (
            <span className="absolute top-3.5 left-3.5 z-10 bg-andean-black/85 backdrop-blur-sm text-wool-cream text-[10px] font-semibold tracking-[0.16em] uppercase px-3 py-1.5 rounded-sm pointer-events-none">
              {badge}
            </span>
          )}

          {/* Botón ampliar Lightbox */}
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Ampliar fotografía en pantalla completa"
            className="absolute top-3.5 right-3.5 z-10 w-10 h-10 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center text-andean-black shadow-md hover:bg-inca-gold transition-colors"
          >
            <Maximize2 className="w-4 h-4" />
          </button>

          {/* Indicador de zoom desktop */}
          <span className="hidden lg:inline-flex items-center gap-1.5 absolute bottom-3.5 right-3.5 z-10 bg-andean-black/70 text-wool-cream text-[11px] px-2.5 py-1 rounded-sm pointer-events-none opacity-80 group-hover:opacity-0 transition-opacity">
            <ZoomIn className="w-3.5 h-3.5" /> Pasa el cursor para acercar
          </span>

          {/* Contador */}
          {total > 1 && (
            <span className="absolute bottom-3.5 left-3.5 z-10 bg-andean-black/75 text-wool-cream text-[11px] px-2.5 py-1 rounded-sm font-medium">
              {activeIndex + 1} / {total}
            </span>
          )}

          {/* Flechas de navegación */}
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Fotografía anterior"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/90 hover:bg-inca-gold text-andean-black rounded-full flex items-center justify-center shadow-md transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Fotografía siguiente"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/90 hover:bg-inca-gold text-andean-black rounded-full flex items-center justify-center shadow-md transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Indicadores de posición */}
        {total > 1 && (
          <div className="flex items-center justify-center gap-2" aria-label="Indicadores de galería">
            {images.map((img, i) => (
              <button
                key={`dot-${img.src}`}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`Ir a la imagen ${i + 1}`}
                aria-current={i === activeIndex ? 'true' : undefined}
                className={`h-2 rounded-full transition-all ${
                  i === activeIndex
                    ? 'w-7 bg-inca-gold'
                    : 'w-2 bg-warm-stone hover:bg-inca-gold/50'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modal Lightbox ampliado */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Galería ampliada de ${productName}`}
          className="fixed inset-0 z-[80] bg-andean-black/95 flex flex-col items-center justify-center p-4"
        >
          <div className="w-full max-w-5xl flex items-center justify-between text-wool-cream mb-3">
            <span className="text-xs tracking-widest uppercase text-wool-cream/80">
              {productName} · {activeIndex + 1} / {total}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLightboxZoomed((z) => !z)}
                aria-label={lightboxZoomed ? 'Reducir zoom' : 'Acercar detalle'}
                className="w-10 h-10 rounded-sm bg-white/10 hover:bg-inca-gold hover:text-andean-black flex items-center justify-center transition-colors"
              >
                {lightboxZoomed ? (
                  <ZoomOut className="w-5 h-5" />
                ) : (
                  <ZoomIn className="w-5 h-5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setLightboxOpen(false)
                  setLightboxZoomed(false)
                }}
                aria-label="Cerrar galería ampliada"
                className="w-10 h-10 rounded-sm bg-white/10 hover:bg-wiphala-red flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            className="relative w-full max-w-4xl flex-1 max-h-[78vh] overflow-auto flex items-center justify-center"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className={`relative transition-transform duration-300 ${
                lightboxZoomed ? 'scale-150 cursor-zoom-out' : 'cursor-zoom-in'
              }`}
              style={{ width: '100%', height: '100%', minHeight: '60vh' }}
              onClick={() => setLightboxZoomed((z) => !z)}
            >
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="95vw"
                className="object-contain"
              />
            </div>

            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Imagen anterior"
                  className="fixed left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-inca-gold hover:text-andean-black text-white flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Imagen siguiente"
                  className="fixed right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-inca-gold hover:text-andean-black text-white flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          <p className="mt-3 text-xs text-wool-cream/70 text-center max-w-xl">
            {current.alt}
          </p>
        </div>
      )}
    </div>
  )
}
