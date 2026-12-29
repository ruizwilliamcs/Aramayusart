import React from 'react'
import { describe, it, expect, beforeEach } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { PRODUCTS } from '@/data/products'
import {
  calculateDiscountPercentage,
  formatCurrency,
  getProductPricing,
  isValidDiscount,
} from '@/lib/pricing'
import {
  ProductPrice,
  ProductDiscountBadge,
} from '@components/shared/ProductPrice'
import { useCartStore } from '@store/cartStore'
import type { Product } from '@/types/product'

describe('Sistema de Precios y Descuentos', () => {
  beforeEach(() => {
    useCartStore.getState().clearCart()
  })

  it('muestra únicamente el precio original vigente en las 5 prendas oficiales (sin descuentos activos)', () => {
    const expectedPrices: Record<string, number> = {
      'chompa-mod-milano': 160,
      'ruana-mod-luna': 145,
      'ruana-mod-tocapu': 160,
      'ruana-mod-tocapu-tierra': 160,
      'gorra-doble-cara': 45,
    }

    expect(PRODUCTS).toHaveLength(5)
    for (const product of PRODUCTS) {
      expect(product.price).toBe(expectedPrices[product.id])
      expect(product.originalPrice).toBeNull()
      expect(product.discountEnabled).toBe(false)

      const resolved = getProductPricing(product)
      expect(resolved.hasDiscount).toBe(false)
      expect(resolved.discountPercentage).toBeNull()
    }
  })

  it('calcula correctamente el porcentaje de descuento cuando se habilita una promoción válida', () => {
    expect(calculateDiscountPercentage(300, 240, true)).toBe(20)
    expect(calculateDiscountPercentage(200, 160, true)).toBe(20)
    expect(calculateDiscountPercentage(170, 145, true)).toBe(15)
    expect(calculateDiscountPercentage(55, 45, true)).toBe(18)
  })

  it('rechaza promociones inválidas o desactivadas', () => {
    expect(calculateDiscountPercentage(300, 240, false)).toBeNull()
    expect(calculateDiscountPercentage(null, 160, true)).toBeNull()
    expect(calculateDiscountPercentage(0, 160, true)).toBeNull()
    expect(calculateDiscountPercentage(-50, 160, true)).toBeNull()
    expect(calculateDiscountPercentage(160, 160, true)).toBeNull()
    expect(calculateDiscountPercentage(140, 160, true)).toBeNull()
    expect(calculateDiscountPercentage(Number.NaN, 160, true)).toBeNull()

    expect(
      isValidDiscount({ currentPrice: 160, originalPrice: 200, discountEnabled: true }),
    ).toBe(true)
    expect(
      isValidDiscount({ currentPrice: 160, originalPrice: 200, discountEnabled: false }),
    ).toBe(false)
  })

  it('formatea consistentemente precios en USD y PEN (es-PE)', () => {
    expect(formatCurrency(160, 'USD')).toBe('US$ 160.00')
    expect(formatCurrency(45, 'USD')).toBe('US$ 45.00')
    expect(formatCurrency(300, 'PEN')).toContain('300.00')
    expect(formatCurrency(300, 'PEN')).toMatch(/S\/\s?300\.00/)
  })

  it('muestra únicamente el precio actual en las prendas sin promoción activa', () => {
    const chompa = PRODUCTS[0]

    const html = renderToStaticMarkup(
      React.createElement(ProductPrice, {
        product: chompa,
        showBadge: true,
      }),
    )

    expect(html).toContain('US$ 160.00')
    expect(html).not.toContain('line-through')
    expect(html).not.toContain('%')

    const badgeHtml = renderToStaticMarkup(
      React.createElement(ProductDiscountBadge, { product: chompa }),
    )
    expect(badgeHtml).toBe('')
  })

  it('renderiza precio tachado, precio actual y etiqueta -20% cuando se habilita explícitamente', () => {
    const promoProduct: Product = {
      ...PRODUCTS[0],
      originalPrice: 200,
      discountEnabled: true,
    }

    const html = renderToStaticMarkup(
      React.createElement(ProductPrice, {
        product: promoProduct,
        size: 'lg',
        showBadge: true,
        showLabels: true,
      }),
    )

    expect(html).toContain('line-through')
    expect(html).toContain('US$ 200.00')
    expect(html).toContain('US$ 160.00')
    expect(html).toContain('-20%')
  })

  it('cobra exclusivamente el precio actual en el carrito', () => {
    const chompa = PRODUCTS[0]
    useCartStore.getState().addItem(chompa, '#D8C7B0', 'M')
    useCartStore.getState().addItem(chompa, '#D8C7B0', 'M')

    const state = useCartStore.getState()
    expect(state.itemCount).toBe(2)
    expect(state.subtotal).toBe(320)
  })
})
