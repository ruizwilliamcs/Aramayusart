'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ShieldCheck, Lock } from 'lucide-react'
import { useCartStore } from '@store/cartStore'
import { formatPrice } from '@/data/products'
import { getProductPricing } from '@/lib/pricing'
import toast from 'react-hot-toast'

export function CartSummary() {
  const { items, subtotal, discount, applyCoupon, coupon } = useCartStore()
  const [couponInput, setCouponInput] = useState('')
  const shipping = 0 // Envío gratuito según política oficial de EE. UU., Canadá, Australia, Reino Unido y UE
  const total = Math.max(0, subtotal + shipping - discount)

  // Ahorro informativo respecto a precios anteriores tachados (el subtotal ya usa únicamente el precio actual)
  const promoSavings = items.reduce((sum, item) => {
    const pricing = getProductPricing(item.product)
    return sum + pricing.savingsAmount * item.quantity
  }, 0)

  const handleCoupon = async () => {
    if (!couponInput.trim()) return
    const ok = await applyCoupon(couponInput)
    if (ok) toast.success('¡Cupón aplicado!')
    else toast.error('Cupón no válido')
  }

  return (
    <aside aria-label="Resumen del pedido" className="card h-fit lg:sticky lg:top-24">
      <div className="p-4 sm:p-5 border-b border-warm-stone/80 bg-wool-cream/40">
        <h2 className="font-heading text-lg font-semibold text-andean-black">
          Resumen del pedido
        </h2>
      </div>
      <div className="p-5 space-y-3.5 text-sm">
        <div className="flex justify-between">
          <span className="text-stone-600">Subtotal</span>
          <span className="font-medium">{formatPrice(subtotal, 'USD')}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-stone-600">Envío estándar</span>
          <span className="text-coca-green font-medium">Gratis*</span>
        </div>
        <p className="text-[11px] text-stone-400 leading-snug">
          *Envío gratuito en pedidos dentro de EE. UU., Canadá, Australia, Reino
          Unido y la UE.
        </p>

        {promoSavings > 0 && (
          <div className="flex justify-between text-xs text-coca-green font-medium">
            <span>Ahorro incluido en ofertas</span>
            <span>{formatPrice(promoSavings, 'USD')}</span>
          </div>
        )}

        {discount > 0 && (
          <div className="flex justify-between text-coca-green font-medium">
            <span>Descuento ({coupon})</span>
            <span>−{formatPrice(discount, 'USD')}</span>
          </div>
        )}

        <div className="border-t border-warm-stone pt-3.5 flex justify-between items-baseline">
          <span className="font-semibold text-andean-black">Total</span>
          <span className="price-text text-2xl font-bold text-andean-black">
            {formatPrice(total, 'USD')}
          </span>
        </div>

        {!coupon && items.length > 0 && (
          <div className="flex gap-2 pt-2">
            <label htmlFor="coupon-input" className="sr-only">
              Código de cupón
            </label>
            <input
              id="coupon-input"
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
              placeholder="Código de cupón"
              className="input-base flex-1 text-xs"
            />
            <button
              type="button"
              onClick={handleCoupon}
              className="btn-dark px-4 py-2 text-xs"
            >
              Aplicar
            </button>
          </div>
        )}

        {items.length > 0 && (
          <Link href="/checkout" className="btn-primary w-full text-center mt-2">
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            Continuar al pago
          </Link>
        )}

        <Link
          href="/catalogo"
          className="w-full text-center block text-xs text-stone-500 hover:text-andean-black transition-colors py-1.5"
        >
          Seguir explorando prendas
        </Link>

        <div className="flex items-center justify-center gap-2 text-[11px] text-stone-500 pt-2 border-t border-warm-stone/60">
          <ShieldCheck className="w-4 h-4 text-coca-green flex-shrink-0" aria-hidden="true" />
          Compra protegida · Devoluciones en 5 días
        </div>
      </div>
    </aside>
  )
}
