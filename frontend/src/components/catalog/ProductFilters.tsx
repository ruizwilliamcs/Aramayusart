'use client'

import { RotateCcw, Heart } from 'lucide-react'
import {
  PRODUCTS,
  CATALOG_CATEGORIES,
  CATALOG_MATERIALS,
  CATALOG_SIZES,
  CATALOG_COLORS,
  CATALOG_PRICE_BOUNDS,
  formatPrice,
} from '@/data/products'

export interface CatalogFiltersValue {
  categories: string[]
  sizes: string[]
  materials: string[]
  colors: string[]
  maxPrice: number
  onlyFavorites: boolean
}

interface ProductFiltersProps {
  value: CatalogFiltersValue
  onChange: (next: CatalogFiltersValue) => void
  onReset: () => void
  wishlistCount: number
}

function toggleItem(arr: string[], item: string): string[] {
  return arr.includes(item) ? arr.filter((v) => v !== item) : [...arr, item]
}

export function ProductFilters({
  value,
  onChange,
  onReset,
  wishlistCount,
}: ProductFiltersProps) {
  const hasActiveFilters =
    value.categories.length > 0 ||
    value.sizes.length > 0 ||
    value.materials.length > 0 ||
    value.colors.length > 0 ||
    value.maxPrice < CATALOG_PRICE_BOUNDS.max ||
    value.onlyFavorites

  return (
    <div className="space-y-6 text-sm">
      {/* Categorías reales */}
      <fieldset>
        <legend className="text-[11px] font-semibold uppercase tracking-[0.2em] text-inca-gold-dark mb-3">
          Categoría
        </legend>
        <div className="space-y-2">
          {CATALOG_CATEGORIES.map((category) => {
            const count = PRODUCTS.filter((p) => p.category === category).length
            const checked = value.categories.includes(category)
            return (
              <label
                key={category}
                className="flex items-center justify-between gap-2 cursor-pointer group py-0.5"
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      onChange({
                        ...value,
                        categories: toggleItem(value.categories, category),
                      })
                    }
                    className="w-4 h-4 rounded-sm border-warm-stone text-inca-gold focus:ring-inca-gold accent-inca-gold"
                  />
                  <span className="text-stone-700 group-hover:text-andean-black transition-colors">
                    {category}
                  </span>
                </span>
                <span className="text-xs text-stone-400">({count})</span>
              </label>
            )
          })}
        </div>
      </fieldset>

      {/* Tallas reales */}
      <fieldset className="border-t border-warm-stone/80 pt-5">
        <legend className="text-[11px] font-semibold uppercase tracking-[0.2em] text-inca-gold-dark mb-3">
          Talla disponible
        </legend>
        <div className="flex flex-wrap gap-2">
          {CATALOG_SIZES.map((size) => {
            const active = value.sizes.includes(size)
            return (
              <button
                key={size}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  onChange({
                    ...value,
                    sizes: toggleItem(value.sizes, size),
                  })
                }
                className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-sm border transition-all ${
                  active
                    ? 'bg-andean-black text-wool-cream border-andean-black'
                    : 'bg-white text-stone-700 border-warm-stone hover:border-andean-black'
                }`}
              >
                {size}
              </button>
            )
          })}
        </div>
      </fieldset>

      {/* Material / Composición real */}
      <fieldset className="border-t border-warm-stone/80 pt-5">
        <legend className="text-[11px] font-semibold uppercase tracking-[0.2em] text-inca-gold-dark mb-3">
          Material
        </legend>
        <div className="space-y-2">
          {CATALOG_MATERIALS.map((material) => {
            const count = PRODUCTS.filter((p) => p.material === material).length
            const checked = value.materials.includes(material)
            return (
              <label
                key={material}
                className="flex items-center justify-between gap-2 cursor-pointer group py-0.5"
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      onChange({
                        ...value,
                        materials: toggleItem(value.materials, material),
                      })
                    }
                    className="w-4 h-4 rounded-sm border-warm-stone accent-inca-gold"
                  />
                  <span className="text-stone-700 group-hover:text-andean-black transition-colors">
                    {material}
                  </span>
                </span>
                <span className="text-xs text-stone-400">({count})</span>
              </label>
            )
          })}
        </div>
      </fieldset>

      {/* Colores reales */}
      <fieldset className="border-t border-warm-stone/80 pt-5">
        <legend className="text-[11px] font-semibold uppercase tracking-[0.2em] text-inca-gold-dark mb-3">
          Colores y combinaciones
        </legend>
        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          {CATALOG_COLORS.map((color) => {
            const checked = value.colors.includes(color.name)
            const swatchBg =
              color.swatches && color.swatches.length >= 2
                ? `linear-gradient(135deg, ${color.swatches[0]} 50%, ${color.swatches[1]} 50%)`
                : color.hex
            return (
              <label
                key={color.name}
                className="flex items-center gap-2.5 cursor-pointer group py-0.5"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() =>
                    onChange({
                      ...value,
                      colors: toggleItem(value.colors, color.name),
                    })
                  }
                  className="w-4 h-4 rounded-sm border-warm-stone accent-inca-gold"
                />
                <span
                  className="w-4 h-4 rounded-full border border-stone-300 flex-shrink-0"
                  style={{ background: swatchBg }}
                  aria-hidden="true"
                />
                <span className="text-xs text-stone-700 group-hover:text-andean-black transition-colors">
                  {color.name}
                </span>
              </label>
            )
          })}
        </div>
      </fieldset>

      {/* Rango de precio real (US$ 45 — US$ 160) */}
      <fieldset className="border-t border-warm-stone/80 pt-5">
        <legend className="text-[11px] font-semibold uppercase tracking-[0.2em] text-inca-gold-dark mb-3">
          Precio máximo
        </legend>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-stone-600">
            <span>{formatPrice(CATALOG_PRICE_BOUNDS.min, 'USD')}</span>
            <span className="font-semibold text-andean-black">
              Hasta {formatPrice(value.maxPrice, 'USD')}
            </span>
          </div>
          <input
            type="range"
            min={CATALOG_PRICE_BOUNDS.min}
            max={CATALOG_PRICE_BOUNDS.max}
            step={5}
            value={value.maxPrice}
            aria-label="Filtrar por precio máximo"
            onChange={(e) =>
              onChange({ ...value, maxPrice: Number(e.target.value) })
            }
            className="w-full accent-inca-gold cursor-pointer"
          />
        </div>
      </fieldset>

      {/* Favoritos */}
      <div className="border-t border-warm-stone/80 pt-5">
        <label className="flex items-center justify-between gap-2 cursor-pointer">
          <span className="flex items-center gap-2 text-stone-700">
            <Heart
              className={`w-4 h-4 ${
                value.onlyFavorites ? 'fill-wiphala-red text-wiphala-red' : 'text-stone-400'
              }`}
            />
            Solo mis favoritos
          </span>
          <span className="flex items-center gap-2">
            <span className="text-xs text-stone-400">({wishlistCount})</span>
            <input
              type="checkbox"
              checked={value.onlyFavorites}
              onChange={(e) =>
                onChange({ ...value, onlyFavorites: e.target.checked })
              }
              className="w-4 h-4 rounded-sm accent-inca-gold"
            />
          </span>
        </label>
      </div>

      {/* Reset */}
      {hasActiveFilters && (
        <button
          type="button"
          onClick={onReset}
          className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-semibold uppercase tracking-wider text-wiphala-red border border-wiphala-red/30 rounded-sm hover:bg-wiphala-red hover:text-white transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Limpiar filtros
        </button>
      )}
    </div>
  )
}
