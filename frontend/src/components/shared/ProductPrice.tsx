'use client'

import type { Product } from '@/types/product'
import { formatCurrency, getProductPricing } from '@/lib/pricing'

export type ProductPriceSize = 'xs' | 'sm' | 'md' | 'lg'

export interface ProductPriceProps {
  product: Pick<Product, 'price' | 'originalPrice' | 'discountEnabled' | 'currency'>
  size?: ProductPriceSize
  showBadge?: boolean
  showLabels?: boolean
  showCurrencyCode?: boolean
  layout?: 'inline' | 'stacked'
  className?: string
}

const SIZE_CLASSES: Record<
  ProductPriceSize,
  {
    current: string
    original: string
    badge: string
    label: string
    gap: string
  }
> = {
  xs: {
    current: 'text-xs font-semibold text-andean-black',
    original: 'text-[11px] text-stone-400 font-normal',
    badge: 'text-[10px] px-1.5 py-0.5',
    label: 'text-[9px]',
    gap: 'gap-1.5',
  },
  sm: {
    current: 'text-sm font-semibold text-andean-black',
    original: 'text-xs text-stone-400 font-normal',
    badge: 'text-[10px] px-1.5 py-0.5',
    label: 'text-[10px]',
    gap: 'gap-2',
  },
  md: {
    current: 'text-base sm:text-lg font-bold text-andean-black',
    original: 'text-xs text-stone-400 font-normal',
    badge: 'text-[10px] px-1.5 py-0.5',
    label: 'text-[10px]',
    gap: 'gap-x-2 gap-y-0.5',
  },
  lg: {
    current: 'text-2xl sm:text-3xl font-bold text-andean-black',
    original: 'text-base sm:text-lg text-stone-400 font-normal',
    badge: 'text-xs px-2.5 py-1',
    label: 'text-[11px]',
    gap: 'gap-3',
  },
}

/**
 * Etiqueta de descuento reutilizable con contraste alto y texto accesible
 * (no depende únicamente del color para comunicar el ahorro).
 */
export function ProductDiscountBadge({
  product,
  variant = 'subtle',
  className = '',
}: {
  product: Pick<Product, 'price' | 'originalPrice' | 'discountEnabled' | 'currency'>
  variant?: 'subtle' | 'overlay'
  className?: string
}) {
  const { hasDiscount, discountPercentage } = getProductPricing(product)
  if (!hasDiscount || discountPercentage === null) return null

  const styles =
    variant === 'overlay'
      ? 'bg-wiphala-red/95 text-wool-cream border border-wool-cream/20 shadow-sm'
      : 'bg-wiphala-red/10 text-wiphala-red border border-wiphala-red/25'

  return (
    <span
      className={`inline-flex items-center font-heading font-semibold tracking-[0.06em] rounded-sm leading-none ${styles} ${className}`}
      aria-label={`Oferta con ${discountPercentage}% de descuento`}
    >
      -{discountPercentage}%
    </span>
  )
}

/**
 * Componente reutilizable centralizado para mostrar precios de Aramayus Art.
 * - Calcula el porcentaje de descuento automáticamente vía `getProductPricing`.
 * - Muestra precio anterior tachado + precio actual + etiqueta de descuento solo cuando
 *   `discountEnabled === true` y `originalPrice > price`.
 * - Mantiene únicamente el precio actual cuando no existe promoción válida.
 */
export function ProductPrice({
  product,
  size = 'md',
  showBadge = true,
  showLabels = false,
  showCurrencyCode = false,
  layout = 'inline',
  className = '',
}: ProductPriceProps) {
  const pricing = getProductPricing(product)
  const styles = SIZE_CLASSES[size]
  const formattedCurrent = formatCurrency(pricing.currentPrice, pricing.currency)
  const formattedOriginal =
    pricing.hasDiscount && pricing.originalPrice !== null
      ? formatCurrency(pricing.originalPrice, pricing.currency)
      : null

  if (!pricing.hasDiscount) {
    return (
      <div className={`inline-flex items-baseline flex-wrap ${styles.gap} ${className}`}>
        <span className={`price-text ${styles.current}`}>
          <span className="sr-only">Precio: </span>
          {formattedCurrent}
        </span>
        {showCurrencyCode && (
          <span className="text-xs text-stone-400 uppercase tracking-wider">
            {pricing.currency}
          </span>
        )}
      </div>
    )
  }

  return (
    <div
      className={`flex ${
        layout === 'stacked'
          ? 'flex-col items-start gap-1'
          : `flex-wrap items-baseline ${styles.gap}`
      } ${className}`}
      aria-label={`Precio actual ${formattedCurrent}, precio anterior ${formattedOriginal}, descuento del ${pricing.discountPercentage} por ciento`}
    >
      <div className={`flex flex-wrap items-baseline ${styles.gap}`}>
        {/* Precio anterior tachado */}
        <div className="inline-flex flex-col">
          <span
            className={`line-through decoration-stone-400/90 tabular-nums ${styles.original}`}
          >
            <span className="sr-only">Precio anterior: </span>
            {formattedOriginal}
          </span>
          {showLabels && (
            <span className={`${styles.label} text-stone-400 leading-tight mt-0.5`}>
              Precio antes
            </span>
          )}
        </div>

        {/* Precio actual vigente */}
        <div className="inline-flex flex-col">
          <span className="inline-flex items-baseline gap-1.5">
            <span className={`price-text ${styles.current}`}>
              <span className="sr-only">Precio actual: </span>
              {formattedCurrent}
            </span>
            {showCurrencyCode && (
              <span className="text-xs text-stone-400 uppercase tracking-wider">
                {pricing.currency}
              </span>
            )}
          </span>
          {showLabels && (
            <span className={`${styles.label} text-andean-black/75 font-medium leading-tight mt-0.5`}>
              Precio actual
            </span>
          )}
        </div>
      </div>

      {/* Etiqueta visual compacta de oferta */}
      {showBadge && pricing.discountPercentage !== null && (
        <span
          className={`inline-flex items-center font-heading font-semibold tracking-[0.06em] rounded-sm leading-none bg-wiphala-red/10 text-wiphala-red border border-wiphala-red/25 ${styles.badge}`}
        >
          -{pricing.discountPercentage}%
        </span>
      )}
    </div>
  )
}
