'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'
import { useCartStore } from '@store/cartStore'
import { formatPrice, getColorLabel } from '@/data/products'
import { ProductPrice } from '@components/shared/ProductPrice'

export function CartItems() {
  const { items, updateQuantity, removeItem } = useCartStore()

  if (!items.length) {
    return (
      <div className="card p-10 sm:p-14 text-center space-y-4">
        <div className="w-14 h-14 mx-auto rounded-full bg-wool-cream flex items-center justify-center text-inca-gold-dark">
          <ShoppingBag className="w-6 h-6" aria-hidden="true" />
        </div>
        <h2 className="font-heading text-2xl text-andean-black">
          Tu carrito está vacío
        </h2>
        <p className="text-sm text-stone-500 max-w-sm mx-auto">
          Explora nuestras cinco prendas artesanales tejidas en fibra de alpaca
          peruana y agrega tus favoritas.
        </p>
        <Link href="/catalogo" className="btn-dark inline-flex">
          Ir al catálogo
        </Link>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="p-4 sm:p-5 border-b border-warm-stone/80 flex justify-between items-center bg-wool-cream/40">
        <span className="font-semibold text-sm text-andean-black">
          Productos en el carrito
        </span>
        <span className="text-xs text-stone-500">
          {items.length} {items.length === 1 ? 'artículo' : 'artículos'}
        </span>
      </div>

      {items.map((item) => {
        const colorName = getColorLabel(item.product, item.selectedColor)
        return (
          <div
            key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
            className="p-4 sm:p-5 border-b border-warm-stone/60 grid grid-cols-[80px_1fr] sm:grid-cols-[88px_1fr_auto] gap-4 items-center last:border-0"
          >
            <Link
              href={`/producto/${item.product.id}`}
              className="relative w-20 sm:w-[88px] aspect-[3/4] rounded-sm overflow-hidden bg-wool-cream flex-shrink-0"
            >
              <Image
                src={item.product.images[0]}
                alt={item.product.name}
                fill
                sizes="88px"
                className="object-cover object-top"
              />
            </Link>

            <div className="min-w-0">
              <Link
                href={`/producto/${item.product.id}`}
                className="font-heading text-base sm:text-lg text-andean-black hover:text-inca-gold-dark transition-colors block mb-1"
              >
                {item.product.name}
              </Link>
              <div className="flex gap-1.5 flex-wrap mb-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] px-2 py-0.5 border border-warm-stone rounded-sm text-stone-600 bg-wool-cream/40">
                  <span
                    className="inline-block w-2.5 h-2.5 rounded-full border border-stone-300"
                    style={{ background: item.selectedColor }}
                    aria-hidden="true"
                  />
                  {colorName}
                </span>
                <span className="text-[11px] px-2 py-0.5 border border-warm-stone rounded-sm text-stone-600 bg-wool-cream/40">
                  Talla: {item.selectedSize}
                </span>
                {item.product.material && (
                  <span className="text-[11px] px-2 py-0.5 border border-warm-stone rounded-sm text-stone-600 bg-wool-cream/40">
                    {item.product.material}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label={`Disminuir cantidad de ${item.product.name}`}
                  onClick={() =>
                    updateQuantity(
                      item.product.id,
                      item.selectedColor,
                      item.selectedSize,
                      item.quantity - 1,
                    )
                  }
                  className="w-8 h-8 border border-warm-stone rounded-sm flex items-center justify-center hover:border-inca-gold transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-7 text-center text-sm font-semibold">
                  {item.quantity}
                </span>
                <button
                  type="button"
                  aria-label={`Aumentar cantidad de ${item.product.name}`}
                  onClick={() =>
                    updateQuantity(
                      item.product.id,
                      item.selectedColor,
                      item.selectedSize,
                      item.quantity + 1,
                    )
                  }
                  className="w-8 h-8 border border-warm-stone rounded-sm flex items-center justify-center hover:border-inca-gold transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  aria-label={`Eliminar ${item.product.name} del carrito`}
                  onClick={() =>
                    removeItem(
                      item.product.id,
                      item.selectedColor,
                      item.selectedSize,
                    )
                  }
                  className="ml-2 w-8 h-8 flex items-center justify-center text-stone-400 hover:text-wiphala-red transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="col-span-2 sm:col-span-1 flex sm:flex-col justify-between items-baseline sm:items-end pt-2 sm:pt-0 border-t sm:border-0 border-warm-stone/50">
              <div className="inline-flex items-baseline gap-1 text-xs text-stone-500">
                <ProductPrice product={item.product} size="xs" showBadge={false} />
                <span>c/u</span>
              </div>
              <p className="price-text text-lg font-bold text-andean-black">
                {formatPrice(
                  item.product.price * item.quantity,
                  item.product.currency,
                )}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
