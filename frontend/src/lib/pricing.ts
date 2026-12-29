import type { Product, ProductPricing } from '@/types/product'

export interface ResolvedProductPricing extends ProductPricing {
  currency: 'USD' | 'PEN'
  hasDiscount: boolean
  discountPercentage: number | null
  savingsAmount: number
}

/**
 * Formatea montos monetarios respetando la moneda configurada en el proyecto.
 * - PEN: usa Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' })
 * - USD: mantiene formato institucional consistente "US$ 160.00" (compatible con el catálogo actual)
 */
export function formatCurrency(
  amount: number,
  currency: 'USD' | 'PEN' = 'USD',
): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0

  if (currency === 'PEN') {
    const formatted = new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(safeAmount)
    return formatted.replace(/\u00A0/g, ' ')
  }

  const formattedNumber = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safeAmount)

  return `US$ ${formattedNumber}`
}

/**
 * Valida todas las condiciones comerciales para mostrar un descuento real:
 * - Promoción habilitada explícitamente (`discountEnabled === true`)
 * - Valores numéricos finitos
 * - Precio actual válido (>= 0)
 * - Precio anterior mayor que cero y estrictamente superior al precio actual
 */
export function isValidDiscount(pricing: ProductPricing): boolean {
  const { currentPrice, originalPrice, discountEnabled } = pricing

  if (!discountEnabled) return false
  if (typeof currentPrice !== 'number' || !Number.isFinite(currentPrice) || currentPrice < 0) {
    return false
  }
  if (
    typeof originalPrice !== 'number' ||
    !Number.isFinite(originalPrice) ||
    originalPrice <= 0
  ) {
    return false
  }

  return originalPrice > currentPrice
}

/**
 * Calcula automáticamente el porcentaje de descuento redondeado:
 * Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
 */
export function calculateDiscountPercentage(
  originalPrice: number | null | undefined,
  currentPrice: number,
  discountEnabled = true,
): number | null {
  if (
    !isValidDiscount({
      currentPrice,
      originalPrice: originalPrice ?? null,
      discountEnabled,
    })
  ) {
    return null
  }

  const pct = Math.round(
    (((originalPrice as number) - currentPrice) / (originalPrice as number)) * 100,
  )

  if (!Number.isFinite(pct) || pct <= 0 || pct >= 100) {
    return null
  }

  return pct
}

/**
 * Resuelve de forma centralizada la estructura de precios de un producto.
 * El precio efectivo de cobro siempre sigue siendo `product.price`.
 */
export function getProductPricing(
  product: Pick<Product, 'price' | 'originalPrice' | 'discountEnabled' | 'currency'>,
): ResolvedProductPricing {
  const currentPrice = Number(product.price)
  const originalPrice =
    product.originalPrice === undefined || product.originalPrice === null
      ? null
      : Number(product.originalPrice)
  const discountEnabled = Boolean(product.discountEnabled)
  const discountPercentage = calculateDiscountPercentage(
    originalPrice,
    currentPrice,
    discountEnabled,
  )
  const hasDiscount = discountPercentage !== null && originalPrice !== null

  return {
    currentPrice,
    originalPrice: hasDiscount ? originalPrice : originalPrice,
    discountEnabled,
    currency: product.currency || 'USD',
    hasDiscount,
    discountPercentage,
    savingsAmount: hasDiscount && originalPrice ? Number((originalPrice - currentPrice).toFixed(2)) : 0,
  }
}
