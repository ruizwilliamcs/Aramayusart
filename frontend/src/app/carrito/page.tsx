import type { Metadata } from 'next'
import { CartItems } from '@components/cart/CartItems'
import { CartSummary } from '@components/cart/CartSummary'
import { Breadcrumbs } from '@components/shared/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Carrito de Compras',
  description: 'Revisa las prendas artesanales en tu carrito de Aramayus Art.',
}

export default function CarritoPage() {
  return (
    <div className="bg-wool-cream min-h-[70vh] py-8 lg:py-12">
      <div className="container-aramayus">
        <Breadcrumbs
          items={[
            { label: 'Inicio', href: '/' },
            { label: 'Carrito de compras' },
          ]}
          className="mb-4"
          includeSchema={false}
        />
        <h1 className="heading-section font-display text-andean-black mb-8">
          Tu Carrito de Compras
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            <CartItems />
          </div>
          <CartSummary />
        </div>
      </div>
    </div>
  )
}
