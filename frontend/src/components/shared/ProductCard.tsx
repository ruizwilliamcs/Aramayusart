'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Heart, Eye, ShoppingBag, Check } from 'lucide-react'
import toast from 'react-hot-toast'
import type { Product } from '@/types/product'
import { formatPrice } from '@/data/products'
import { useWishlistStore } from '@store/wishlistStore'
import { useCartStore } from '@store/cartStore'

interface ProductCardProps {
  product: Product
  priority?: boolean
  layout?: 'grid' | 'list'
}

export function ProductCard({
  product,
  priority = false,
  layout = 'grid',
}: ProductCardProps) {
  const [mounted, setMounted] = useState(false)
  const [justAdded, setJustAdded] = useState(false)
  const toggleWishlist = useWishlistStore((s) => s.toggle)
  const isWishlisted = useWishlistStore((s) => s.ids.includes(product.id))
  const addItem = useCartStore((s) => s.addItem)

  useEffect(() => {
    setMounted(true)
  }, [])

  const primaryImage = product.gallery?.[0] ?? {
    src: product.images[0],
    alt: product.name,
    width: 1024,
    height: 1536,
  }
  const secondaryImage = product.gallery?.[1] ?? (product.images[1]
    ? { src: product.images[1], alt: `${product.name} — vista alternativa` }
    : null)

  const colorOptions = product.colorOptions ?? []
  const hasSingleVariant =
    (product.sizes?.length ?? 0) === 1 && (colorOptions.length <= 1)

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const defaultColor = colorOptions[0]?.hex || product.colors[0] || '#1A0A00'
    const defaultSize = product.sizes[0] || 'Estándar'
    addItem(product, defaultColor, defaultSize)
    setJustAdded(true)
    toast.success(`${product.name} agregado al carrito`)
    setTimeout(() => setJustAdded(false), 1800)
  }

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist(product.id)
    toast.success(
      isWishlisted
        ? 'Eliminado de tus favoritos'
        : `${product.name} guardado en favoritos`,
    )
  }

  const saved = mounted && isWishlisted

  if (layout === 'list') {
    return (
      <article className="card group hover:shadow-md hover:border-inca-gold/40 transition-all flex flex-col sm:flex-row">
        <Link
          href={`/producto/${product.id}`}
          className="relative w-full sm:w-56 md:w-64 aspect-[3/4] sm:aspect-auto sm:min-h-[260px] flex-shrink-0 overflow-hidden bg-wool-cream/60"
        >
          <Image
            src={primaryImage.src}
            alt={primaryImage.alt}
            fill
            priority={priority}
            loading={priority ? undefined : 'lazy'}
            decoding="async"
            sizes="(max-width: 640px) 100vw, 256px"
            className={`object-cover object-top transition-all duration-700 ${
              secondaryImage ? 'group-hover:opacity-0' : 'group-hover:scale-105'
            }`}
          />
          {secondaryImage && (
            <Image
              src={secondaryImage.src}
              alt={secondaryImage.alt}
              fill
              loading="lazy"
              decoding="async"
              sizes="(max-width: 640px) 100vw, 256px"
              className="object-cover object-top opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
            />
          )}
          <button
            type="button"
            onClick={handleToggleFavorite}
            aria-label={saved ? `Quitar ${product.name} de favoritos` : `Agregar ${product.name} a favoritos`}
            aria-pressed={saved}
            className="absolute top-3 right-3 z-10 w-9 h-9 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                saved ? 'fill-wiphala-red text-wiphala-red' : 'text-stone-600'
              }`}
            />
          </button>
        </Link>

        <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-inca-gold-dark">
                {product.brand || 'Aramayus Art'} · {product.category}
              </span>
              {product.sku && (
                <span className="text-[11px] text-stone-400 font-mono">
                  Cód. {product.sku}
                </span>
              )}
            </div>
            <Link href={`/producto/${product.id}`}>
              <h3 className="font-heading font-semibold text-xl sm:text-2xl text-andean-black group-hover:text-inca-gold-dark transition-colors mb-2">
                {product.name}
              </h3>
            </Link>
            <p className="text-sm text-stone-600 leading-relaxed line-clamp-2 mb-3">
              {product.shortDescription || product.description}
            </p>
            <div className="flex flex-wrap gap-2 text-xs text-stone-600">
              <span className="px-2.5 py-1 bg-wool-cream rounded-sm border border-warm-stone/80">
                {product.material}
              </span>
              <span className="px-2.5 py-1 bg-wool-cream rounded-sm border border-warm-stone/80">
                Peso: {product.weight} g
              </span>
              <span className="px-2.5 py-1 bg-wool-cream rounded-sm border border-warm-stone/80">
                Talla: {product.sizes.join(', ')}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-warm-stone/70">
            <div>
              <p className="price-text text-xl font-bold text-andean-black">
                {formatPrice(product.price, product.currency)}
              </p>
              {product.availabilityText && (
                <p className="text-[11px] text-coca-green font-medium">
                  {product.availabilityText}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2">
              {hasSingleVariant && (
                <button
                  type="button"
                  onClick={handleQuickAdd}
                  className="btn-outline-dark px-4 py-2 text-[11px]"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-coca-green" /> Agregado
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-3.5 h-3.5" /> Agregar
                    </>
                  )}
                </button>
              )}
              <Link
                href={`/producto/${product.id}`}
                className="btn-dark px-5 py-2 text-[11px]"
              >
                <Eye className="w-3.5 h-3.5" /> Ver detalles
              </Link>
            </div>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="card group hover:shadow-lg hover:border-inca-gold/40 transition-all duration-300 flex flex-col h-full">
      {/* Imagen principal + secundaria al hover */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-wool-cream/70">
        <Link
          href={`/producto/${product.id}`}
          className="block w-full h-full relative"
          aria-label={`Ver ${product.name}`}
        >
          <Image
            src={primaryImage.src}
            alt={primaryImage.alt}
            fill
            priority={priority}
            loading={priority ? undefined : 'lazy'}
            decoding="async"
            sizes="(max-width: 480px) 92vw, (max-width: 768px) 48vw, (max-width: 1280px) 32vw, 24vw"
            className={`object-cover object-top transition-all duration-700 ${
              secondaryImage
                ? 'group-hover:opacity-0 group-hover:scale-[1.03]'
                : 'group-hover:scale-105'
            }`}
          />
          {secondaryImage && (
            <Image
              src={secondaryImage.src}
              alt={secondaryImage.alt}
              fill
              loading="lazy"
              decoding="async"
              sizes="(max-width: 480px) 92vw, (max-width: 768px) 48vw, (max-width: 1280px) 32vw, 24vw"
              className="object-cover object-top opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
            />
          )}
        </Link>

        {/* Etiqueta superior */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {product.material === '100% Baby Alpaca' && (
            <span className="bg-andean-black/85 backdrop-blur-sm text-wool-cream text-[10px] px-2.5 py-1 font-medium tracking-[0.12em] uppercase rounded-sm">
              100% Baby Alpaca
            </span>
          )}
          {product.tag && product.material !== '100% Baby Alpaca' && (
            <span className="bg-coca-green/90 backdrop-blur-sm text-wool-cream text-[10px] px-2.5 py-1 font-medium tracking-[0.12em] uppercase rounded-sm">
              {product.tag}
            </span>
          )}
        </div>

        {/* Botón favoritos */}
        <button
          type="button"
          onClick={handleToggleFavorite}
          aria-label={
            saved
              ? `Quitar ${product.name} de favoritos`
              : `Agregar ${product.name} a favoritos`
          }
          aria-pressed={saved}
          className="absolute top-3 right-3 z-10 w-9 h-9 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              saved ? 'fill-wiphala-red text-wiphala-red' : 'text-stone-600'
            }`}
          />
        </button>

        {/* Contador de galería */}
        {product.images.length > 1 && (
          <span className="absolute bottom-2.5 left-3 bg-andean-black/70 backdrop-blur-sm text-wool-cream text-[10px] px-2 py-0.5 rounded-sm">
            {product.images.length} fotos
          </span>
        )}
      </div>

      {/* Información comercial */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-inca-gold-dark">
              {product.brand || 'Aramayus Art'} · {product.category}
            </p>
            {product.sku && (
              <span className="text-[10px] text-stone-400 font-mono">
                {product.sku}
              </span>
            )}
          </div>

          <Link href={`/producto/${product.id}`}>
            <h3 className="font-heading font-semibold text-base sm:text-lg leading-snug text-andean-black group-hover:text-inca-gold-dark transition-colors line-clamp-2 mb-1.5">
              {product.name}
            </h3>
          </Link>

          <p className="text-xs text-stone-500 line-clamp-2 mb-3">
            {product.subtitle || product.shortDescription}
          </p>

          {/* Muestras de colores reales */}
          {colorOptions.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap" aria-label="Colores disponibles">
              {colorOptions.map((opt) => {
                const swatches = opt.swatches
                const bgStyle =
                  swatches && swatches.length >= 2
                    ? `linear-gradient(135deg, ${swatches[0]} 50%, ${swatches[1]} 50%)`
                    : opt.hex
                return (
                  <span
                    key={opt.name}
                    title={opt.name}
                    className="w-4 h-4 rounded-full border border-stone-300 shadow-inner inline-block"
                    style={{ background: bgStyle }}
                  />
                )
              })}
              <span className="text-[11px] text-stone-500 truncate max-w-[160px]">
                {colorOptions.length === 1
                  ? colorOptions[0].name
                  : `${colorOptions.length} opciones`}
              </span>
            </div>
          )}
        </div>

        <div className="pt-3 border-t border-warm-stone/70 space-y-2.5">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <span className="price-text text-lg font-bold text-andean-black">
                {formatPrice(product.price, product.currency)}
              </span>
              {product.originalPrice && (
                <span className="text-xs line-through text-stone-400 ml-1.5">
                  {formatPrice(product.originalPrice, product.currency)}
                </span>
              )}
            </div>
            {product.availabilityText && (
              <span className="text-[10px] font-medium text-coca-green">
                Disponible
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/producto/${product.id}`}
              className="flex-1 bg-andean-black text-wool-cream min-h-[40px] px-3 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase rounded-sm hover:bg-inca-gold hover:text-andean-black transition-colors flex items-center justify-center gap-1.5"
            >
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              Ver detalles
            </Link>
            {hasSingleVariant && (
              <button
                type="button"
                onClick={handleQuickAdd}
                aria-label={`Agregar ${product.name} al carrito`}
                title="Agregar al carrito"
                className={`w-10 h-10 flex-shrink-0 rounded-sm border flex items-center justify-center transition-colors ${
                  justAdded
                    ? 'bg-coca-green border-coca-green text-white'
                    : 'border-warm-stone text-andean-black hover:border-inca-gold hover:bg-inca-gold/10'
                }`}
              >
                {justAdded ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <ShoppingBag className="w-4 h-4" />
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
