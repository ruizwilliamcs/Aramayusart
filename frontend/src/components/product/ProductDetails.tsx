'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  ShoppingBag,
  Heart,
  Ruler,
  Package,
  Tag,
  CheckCircle2,
  ChevronDown,
  Truck,
  RotateCcw,
  Sparkles,
  MapPin,
  Minus,
  Plus,
  X,
  Shirt,
} from 'lucide-react'
import toast from 'react-hot-toast'
import type { Product } from '@/types/product'
import { formatPrice } from '@/data/products'
import { ENABLE_VIRTUAL_TRY_ON } from '@/config/features'
import { useCartStore } from '@store/cartStore'
import { useWishlistStore } from '@store/wishlistStore'
import { ProductGallery } from '@components/product/ProductGallery'
import { ProductCard } from '@components/shared/ProductCard'
import { Breadcrumbs } from '@components/shared/Breadcrumbs'

interface ProductDetailsProps {
  product: Product
  relatedProducts: Product[]
}

function AccordionSection({
  title,
  defaultOpen = false,
  children,
}: {
  title: string
  defaultOpen?: boolean
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-warm-stone/80">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full flex items-center justify-between py-4 text-left text-sm font-semibold text-andean-black tracking-wide hover:text-inca-gold-dark transition-colors"
      >
        <span>{title}</span>
        <ChevronDown
          className={`w-4 h-4 text-stone-500 transition-transform duration-200 ${
            open ? 'rotate-180 text-inca-gold-dark' : ''
          }`}
          aria-hidden="true"
        />
      </button>
      {open && (
        <div className="pb-5 text-sm text-stone-600 leading-relaxed space-y-3">
          {children}
        </div>
      )}
    </div>
  )
}

export function ProductDetails({
  product,
  relatedProducts,
}: ProductDetailsProps) {
  const router = useRouter()
  const addItem = useCartStore((s) => s.addItem)
  const toggleWishlist = useWishlistStore((s) => s.toggle)
  const isWishlisted = useWishlistStore((s) => s.ids.includes(product.id))

  const colorOptions = product.colorOptions ?? []
  const [mounted, setMounted] = useState(false)
  const [selectedColor, setSelectedColor] = useState<string>(
    colorOptions[0]?.hex || product.colors[0] || '',
  )
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes.length === 1 ? product.sizes[0] : '',
  )
  const [quantity, setQuantity] = useState<number>(1)
  const [addedFeedback, setAddedFeedback] = useState(false)
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const selectedColorObj = colorOptions.find((c) => c.hex === selectedColor)
  const canAdd = Boolean(selectedColor && selectedSize)

  const handleAddToCart = () => {
    if (!canAdd) {
      toast.error('Por favor selecciona color y talla antes de agregar.')
      return
    }
    for (let i = 0; i < quantity; i++) {
      addItem(product, selectedColor, selectedSize)
    }
    setAddedFeedback(true)
    toast.success(
      `${quantity} × ${product.name} (${selectedSize}) agregado al carrito`,
    )
    setTimeout(() => setAddedFeedback(false), 2200)
  }

  const handleBuyNow = () => {
    if (!canAdd) {
      toast.error('Selecciona color y talla para continuar al carrito.')
      return
    }
    for (let i = 0; i < quantity; i++) {
      addItem(product, selectedColor, selectedSize)
    }
    router.push('/carrito')
  }

  const galleryImages =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : product.images.map((src, i) => ({
          src,
          alt: `${product.name} — fotografía ${i + 1}`,
          width: 1024,
          height: 1536,
        }))

  const saved = mounted && isWishlisted

  const specsTable = [
    { label: 'Código / SKU', value: product.sku || product.id },
    { label: 'Marca', value: product.brand || 'Aramayus Art' },
    { label: 'Categoría', value: product.category },
    { label: 'Composición textil', value: product.composition || product.material },
    ...(product.weave ? [{ label: 'Tipo de tejido', value: product.weave }] : []),
    { label: 'Peso aproximado', value: `${product.weight} g` },
    { label: 'Tallas disponibles', value: product.sizes.join(', ') },
    {
      label: 'Colores disponibles',
      value: colorOptions.map((c) => c.name).join(' · '),
    },
    ...(product.origin ? [{ label: 'Origen', value: product.origin }] : []),
    ...(product.craftsmanship
      ? [{ label: 'Elaboración', value: product.craftsmanship }]
      : []),
  ]

  return (
    <div className="bg-wool-cream/60 min-h-screen">
      {/* Breadcrumbs */}
      <div className="bg-white border-b border-warm-stone/80">
        <div className="container-aramayus py-3.5">
          <Breadcrumbs
            items={[
              { label: 'Inicio', href: '/' },
              { label: 'Catálogo', href: '/catalogo' },
              {
                label: product.category,
                href: `/catalogo?category=${encodeURIComponent(product.category)}`,
              },
              { label: product.name },
            ]}
          />
        </div>
      </div>

      {/* Contenido principal del producto */}
      <article className="container-aramayus py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
          {/* Columna izquierda: Galería interactiva */}
          <div className="lg:col-span-7">
            <ProductGallery
              productName={product.name}
              images={galleryImages}
              badge={product.material}
            />
          </div>

          {/* Columna derecha: Información comercial */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-warm-stone rounded-sm p-6 sm:p-8 shadow-[0_2px_12px_rgba(26,10,0,0.04)] space-y-6">
            {/* Marca, categoría y código */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-inca-gold-dark">
                  {product.brand || 'Aramayus Art'} · {product.category}
                </span>
                {product.sku && (
                  <span className="text-xs font-mono text-stone-500 bg-wool-cream px-2 py-0.5 rounded-sm border border-warm-stone/70">
                    SKU: {product.sku}
                  </span>
                )}
              </div>

              <h1 className="font-heading font-semibold text-2xl sm:text-3xl xl:text-4xl text-andean-black leading-tight mb-2">
                {product.name}
              </h1>

              {product.subtitle && (
                <p className="text-sm text-stone-600 leading-relaxed">
                  {product.subtitle}
                </p>
              )}
            </div>

            {/* Precio y disponibilidad */}
            <div className="flex flex-wrap items-baseline justify-between gap-3 pb-5 border-b border-warm-stone/80">
              <div className="flex items-baseline gap-3">
                <span className="price-text text-3xl font-bold text-andean-black">
                  {formatPrice(product.price, product.currency)}
                </span>
                <span className="text-xs text-stone-400 uppercase tracking-wider">
                  {product.currency || 'USD'}
                </span>
              </div>
              {product.availabilityText && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-coca-green bg-coca-green/10 px-2.5 py-1 rounded-sm">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  {product.availabilityText}
                </span>
              )}
            </div>

            {/* Selector de color real */}
            {colorOptions.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs uppercase tracking-[0.16em] font-semibold text-andean-black">
                    Color
                  </span>
                  <span className="text-xs font-medium text-stone-600">
                    {selectedColorObj?.name || selectedColor}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {colorOptions.map((opt) => {
                    const active = selectedColor === opt.hex
                    const bg =
                      opt.swatches && opt.swatches.length >= 2
                        ? `linear-gradient(135deg, ${opt.swatches[0]} 50%, ${opt.swatches[1]} 50%)`
                        : opt.hex
                    return (
                      <button
                        key={opt.name}
                        type="button"
                        onClick={() => setSelectedColor(opt.hex)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-2 px-3 py-2 min-h-[40px] rounded-sm border text-xs transition-all ${
                          active
                            ? 'border-andean-black bg-wool-cream font-semibold text-andean-black ring-1 ring-andean-black'
                            : 'border-warm-stone bg-white text-stone-700 hover:border-inca-gold'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-stone-300 flex-shrink-0"
                          style={{ background: bg }}
                          aria-hidden="true"
                        />
                        <span>{opt.name}</span>
                      </button>
                    )
                  })}
                </div>
                {selectedColorObj?.note && (
                  <p className="text-[11px] text-stone-500 mt-2">
                    * {selectedColorObj.note}
                  </p>
                )}
              </div>
            )}

            {/* Selector de talla real */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs uppercase tracking-[0.16em] font-semibold text-andean-black">
                  Talla
                </span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="text-xs text-inca-gold-dark hover:underline inline-flex items-center gap-1 font-medium"
                >
                  <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                  Guía de tallas
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={active}
                      className={`min-w-[56px] min-h-[42px] px-4 py-2 text-xs font-semibold border rounded-sm transition-all ${
                        active
                          ? 'bg-andean-black text-wool-cream border-andean-black'
                          : 'bg-white border-warm-stone text-stone-700 hover:border-andean-black'
                      }`}
                    >
                      {size}
                    </button>
                  )
                })}
              </div>
              {!selectedSize && (
                <p className="text-xs text-wiphala-red mt-2">
                  * Selecciona una talla disponible para continuar
                </p>
              )}
            </div>

            {/* Cantidad + Acciones comerciales */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-3">
                <div
                  className="inline-flex items-center border border-warm-stone rounded-sm bg-wool-cream/40"
                  aria-label="Selector de cantidad"
                >
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Disminuir cantidad"
                    className="w-11 h-11 flex items-center justify-center text-andean-black hover:bg-warm-mid transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span
                    className="w-10 text-center text-sm font-semibold text-andean-black"
                    aria-live="polite"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Aumentar cantidad"
                    className="w-11 h-11 flex items-center justify-center text-andean-black hover:bg-warm-mid transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!canAdd}
                  className={`flex-1 min-h-[44px] px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase rounded-sm transition-all inline-flex items-center justify-center gap-2 ${
                    addedFeedback
                      ? 'bg-coca-green text-white'
                      : canAdd
                        ? 'bg-andean-black text-wool-cream hover:bg-inca-gold hover:text-andean-black'
                        : 'bg-stone-200 text-stone-400 cursor-not-allowed'
                  }`}
                >
                  {addedFeedback ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" /> ¡Añadido al carrito!
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" /> Agregar al carrito
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    toggleWishlist(product.id)
                    toast.success(
                      saved
                        ? 'Eliminado de favoritos'
                        : `${product.name} guardado en favoritos`,
                    )
                  }}
                  aria-label={saved ? 'Quitar de favoritos' : 'Guardar en favoritos'}
                  aria-pressed={saved}
                  className={`w-11 h-11 flex-shrink-0 rounded-sm border flex items-center justify-center transition-colors ${
                    saved
                      ? 'border-wiphala-red bg-red-50 text-wiphala-red'
                      : 'border-warm-stone text-stone-600 hover:border-wiphala-red hover:text-wiphala-red'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                disabled={!canAdd}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Ir a comprar ahora
              </button>

              {/* Probador virtual oculto mediante Feature Flag centralizado */}
              {ENABLE_VIRTUAL_TRY_ON &&
                product.category.toLowerCase() !== 'accesorios' && (
                  <Link
                    href={`/probador?product=${encodeURIComponent(product.id)}`}
                    className="btn-outline-dark w-full border-inca-gold text-inca-gold-dark hover:bg-inca-gold hover:text-andean-black hover:border-inca-gold"
                  >
                    <Shirt className="w-4 h-4" />
                    Probarme esta prenda
                  </Link>
                )}
            </div>

            {/* Datos rápidos */}
            <div className="grid grid-cols-2 gap-2.5 pt-2">
              {[
                { icon: Tag, label: 'Material', value: product.material },
                { icon: Package, label: 'Peso', value: `${product.weight} g` },
                {
                  icon: MapPin,
                  label: 'Origen',
                  value: product.origin || 'Hecho en Perú',
                },
                {
                  icon: Truck,
                  label: 'Envío',
                  value: 'Gratis EE. UU., UE y más',
                },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-start gap-2.5 bg-wool-cream/65 rounded-sm px-3 py-2.5 border border-warm-stone/70"
                >
                  <Icon
                    className="w-4 h-4 text-inca-gold-dark flex-shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wider text-stone-500">
                      {label}
                    </p>
                    <p className="text-xs font-semibold text-andean-black leading-snug">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sección detallada: Descripción, Especificaciones, Cuidado y Envíos */}
        <section
          aria-label="Información detallada y especificaciones"
          className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          {/* Descripción y significado cultural */}
          <div className="lg:col-span-7 bg-white border border-warm-stone rounded-sm p-6 sm:p-8 space-y-6">
            <div>
              <p className="section-eyebrow">Detalle de la prenda</p>
              <h2 className="font-heading text-2xl text-andean-black mb-4">
                Descripción e Inspiración
              </h2>
              <div className="space-y-3 text-sm sm:text-base text-stone-700 leading-relaxed">
                {(product.fullDescription && product.fullDescription.length > 0
                  ? product.fullDescription
                  : [product.description]
                ).map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            {product.culturalMeaning && (
              <div className="bg-wool-cream/75 border-l-4 border-inca-gold p-5 rounded-r-sm">
                <div className="flex items-center gap-2 text-inca-gold-dark text-xs font-semibold uppercase tracking-[0.18em] mb-1.5">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  Significado Cultural
                </div>
                <p className="text-sm text-andean-black/90 leading-relaxed">
                  {product.culturalMeaning}
                </p>
              </div>
            )}

            {product.features && product.features.length > 0 && (
              <div>
                <h3 className="font-heading text-lg text-andean-black mb-3">
                  Características del producto
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {product.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-sm text-stone-700"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-coca-green flex-shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Tabla de especificaciones y acordeones */}
          <div className="lg:col-span-5 bg-white border border-warm-stone rounded-sm p-6 sm:p-8">
            <p className="section-eyebrow">Ficha técnica</p>
            <h2 className="font-heading text-2xl text-andean-black mb-4">
              Especificaciones
            </h2>

            <dl className="divide-y divide-warm-stone/70 text-sm mb-4">
              {specsTable.map((row) => (
                <div
                  key={row.label}
                  className="py-2.5 grid grid-cols-5 gap-3 items-baseline"
                >
                  <dt className="col-span-2 text-stone-500 text-xs uppercase tracking-wider font-medium">
                    {row.label}
                  </dt>
                  <dd className="col-span-3 text-andean-black font-medium text-right">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="border-t border-warm-stone/80 mt-4">
              <AccordionSection title="Instrucciones de cuidado" defaultOpen>
                <ul className="space-y-2 list-disc pl-4">
                  {(product.careInstructions ?? []).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </AccordionSection>

              <AccordionSection title="Envíos internacionales">
                <ul className="space-y-2">
                  {(product.shippingInfo ?? []).map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <Truck
                        className="w-4 h-4 text-inca-gold-dark flex-shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </AccordionSection>

              {product.returnPolicy && (
                <AccordionSection title={product.returnPolicy.title}>
                  <p className="font-medium text-andean-black flex items-start gap-2">
                    <RotateCcw
                      className="w-4 h-4 text-inca-gold-dark flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{product.returnPolicy.summary}</span>
                  </p>
                  <div className="space-y-2.5 pt-1">
                    {product.returnPolicy.details.map((d) => (
                      <div key={d.label} className="text-xs leading-relaxed">
                        <strong className="text-andean-black">{d.label}: </strong>
                        <span>{d.text}</span>
                      </div>
                    ))}
                  </div>
                </AccordionSection>
              )}
            </div>
          </div>
        </section>

        {/* Productos relacionados: estrictamente las otras 4 prendas autorizadas */}
        {relatedProducts.length > 0 && (
          <section
            aria-labelledby="related-heading"
            className="mt-16 pt-12 border-t border-warm-stone"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="section-eyebrow">Completa tu colección</p>
                <h2
                  id="related-heading"
                  className="heading-section font-heading text-andean-black"
                >
                  Otras prendas de Aramayus Art
                </h2>
              </div>
              <Link
                href="/catalogo"
                className="text-xs font-semibold uppercase tracking-[0.18em] text-inca-gold-dark hover:text-andean-black transition-colors"
              >
                Ver todo el catálogo →
              </Link>
            </div>

            <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </section>
        )}
      </article>

      {/* Modal Guía de tallas (basada exclusivamente en tallas reales de las fichas) */}
      {sizeGuideOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Guía de tallas de Aramayus Art"
          className="fixed inset-0 z-[75] flex items-center justify-center p-4"
        >
          <div
            className="fixed inset-0 bg-andean-black/65 backdrop-blur-[2px]"
            onClick={() => setSizeGuideOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 bg-white border border-warm-stone rounded-sm max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-warm-stone/80 pb-3">
              <h3 className="font-heading text-xl text-andean-black">
                Guía de tallas — {product.name}
              </h3>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                aria-label="Cerrar guía de tallas"
                className="w-9 h-9 flex items-center justify-center rounded-sm text-stone-500 hover:text-andean-black hover:bg-wool-cream"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {product.sizes.includes('Estándar') ? (
              <div className="space-y-3 text-sm text-stone-600 leading-relaxed">
                <p>
                  <strong>Talla Estándar:</strong> Esta prenda está diseñada con
                  una silueta versátil de caída natural que se adapta cómodamente
                  a distintas contexturas.
                </p>
                <p className="text-xs text-stone-500">
                  Si necesitas consultar medidas exactas o pedidos especiales de
                  combinación de color, escríbenos desde nuestra sección de{' '}
                  <Link
                    href="/contacto"
                    onClick={() => setSizeGuideOpen(false)}
                    className="text-inca-gold-dark underline"
                  >
                    Contacto
                  </Link>
                  .
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-sm text-stone-600 leading-relaxed">
                <p>
                  La <strong>{product.name}</strong> está disponible en tallas{' '}
                  <strong>{product.sizes.join(', ')}</strong>. Su corte con cuello
                  cuadrado y mangas ranglán ofrece un calce cómodo y ligeramente
                  holgado.
                </p>
                <ul className="space-y-1.5 text-xs bg-wool-cream/70 p-4 rounded-sm border border-warm-stone/70">
                  <li>
                    <strong>Talla M:</strong> Calce regular para uso habitual M.
                  </li>
                  <li>
                    <strong>Talla L:</strong> Calce holgado y confortable.
                  </li>
                  <li>
                    <strong>Talla XL:</strong> Calce amplio para mayor libertad de
                    movimiento.
                  </li>
                </ul>
                <p className="text-xs text-stone-500">
                  Nota: Las medidas exactas en centímetros por talla no figuran en
                  la ficha actual; puedes solicitarlas por WhatsApp o en{' '}
                  <Link
                    href="/contacto"
                    onClick={() => setSizeGuideOpen(false)}
                    className="text-inca-gold-dark underline"
                  >
                    Contacto
                  </Link>
                  .
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setSizeGuideOpen(false)}
              className="btn-dark w-full"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
