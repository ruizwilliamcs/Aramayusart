'use client'

import { useState, useMemo, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import {
  LayoutGrid,
  List,
  SlidersHorizontal,
  Search,
  X,
} from 'lucide-react'
import { ProductCard } from '@components/shared/ProductCard'
import { Aside } from '@components/layout/Aside'
import {
  ProductFilters,
  type CatalogFiltersValue,
} from '@components/catalog/ProductFilters'
import {
  PRODUCTS,
  CATALOG_PRICE_BOUNDS,
  formatPrice,
} from '@/data/products'
import { useWishlistStore } from '@store/wishlistStore'

const DEFAULT_FILTERS: CatalogFiltersValue = {
  categories: [],
  sizes: [],
  materials: [],
  colors: [],
  maxPrice: CATALOG_PRICE_BOUNDS.max,
  onlyFavorites: false,
}

export function ProductGrid() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const wishlistIds = useWishlistStore((s) => s.ids)

  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [sort, setSort] = useState<'relevance' | 'price_asc' | 'price_desc' | 'newest'>('relevance')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState<CatalogFiltersValue>(DEFAULT_FILTERS)

  // Sincronizar query params iniciales (?category=, ?material=, ?search=, ?favoritos=)
  useEffect(() => {
    const cat = searchParams.get('category')
    const mat = searchParams.get('material')
    const q = searchParams.get('search') || ''
    const fav = searchParams.get('favoritos') === 'true'

    setSearchTerm(q)
    setFilters({
      categories: cat ? [cat] : [],
      sizes: [],
      materials: mat ? [mat] : [],
      colors: [],
      maxPrice: CATALOG_PRICE_BOUNDS.max,
      onlyFavorites: fav,
    })
  }, [searchParams])

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS)
    setSearchTerm('')
    setSort('relevance')
    router.replace('/catalogo', { scroll: false })
  }

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS]

    if (filters.categories.length > 0) {
      list = list.filter((p) =>
        filters.categories.some(
          (c) => c.toLowerCase() === p.category.toLowerCase(),
        ),
      )
    }

    if (filters.sizes.length > 0) {
      list = list.filter((p) =>
        p.sizes.some((s) =>
          filters.sizes.some((fs) => fs.toLowerCase() === s.toLowerCase()),
        ),
      )
    }

    if (filters.materials.length > 0) {
      list = list.filter((p) =>
        filters.materials.some(
          (m) =>
            p.material.toLowerCase().includes(m.toLowerCase()) ||
            (p.composition ?? '').toLowerCase().includes(m.toLowerCase()),
        ),
      )
    }

    if (filters.colors.length > 0) {
      list = list.filter((p) =>
        (p.colorOptions ?? []).some((opt) =>
          filters.colors.some(
            (c) => c.toLowerCase() === opt.name.toLowerCase(),
          ),
        ),
      )
    }

    if (filters.maxPrice < CATALOG_PRICE_BOUNDS.max) {
      list = list.filter((p) => p.price <= filters.maxPrice)
    }

    if (filters.onlyFavorites) {
      list = list.filter((p) => wishlistIds.includes(p.id))
    }

    if (searchTerm.trim()) {
      const q = searchTerm.trim().toLowerCase()
      list = list.filter((p) => {
        const hay = [
          p.name,
          p.sku,
          p.category,
          p.material,
          p.composition,
          p.subtitle,
          p.shortDescription,
          p.description,
          ...(p.colorOptions?.map((c) => c.name) ?? []),
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
        return hay.includes(q)
      })
    }

    switch (sort) {
      case 'price_asc':
        list.sort((a, b) => a.price - b.price)
        break
      case 'price_desc':
        list.sort((a, b) => b.price - a.price)
        break
      case 'newest':
        list.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        break
      default:
        break
    }

    return list
  }, [filters, searchTerm, sort, wishlistIds])

  const activeFilterCount =
    filters.categories.length +
    filters.sizes.length +
    filters.materials.length +
    filters.colors.length +
    (filters.maxPrice < CATALOG_PRICE_BOUNDS.max ? 1 : 0) +
    (filters.onlyFavorites ? 1 : 0) +
    (searchTerm.trim() ? 1 : 0)

  return (
    <div className="container-aramayus py-8 lg:py-10 flex flex-col lg:flex-row gap-8 items-start">
      {/* Aside semántico de filtros reales */}
      <Aside
        title="Filtrar prendas"
        mobileOpen={mobileFiltersOpen}
        onMobileClose={() => setMobileFiltersOpen(false)}
        ariaLabel="Filtros del catálogo de prendas"
        headerAction={
          activeFilterCount > 0 ? (
            <span className="bg-inca-gold text-andean-black text-[10px] font-bold px-2 py-0.5 rounded-full">
              {activeFilterCount}
            </span>
          ) : null
        }
      >
        <ProductFilters
          value={filters}
          onChange={setFilters}
          onReset={resetFilters}
          wishlistCount={wishlistIds.length}
        />
      </Aside>

      {/* Área principal de resultados */}
      <section aria-label="Listado de prendas" className="flex-1 w-full min-w-0">
        {/* Barra superior de búsqueda, filtros móvil y ordenamiento */}
        <div className="bg-white border border-warm-stone rounded-sm p-3.5 sm:p-4 mb-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 min-h-[42px] bg-wool-cream border border-warm-stone rounded-sm text-xs font-semibold uppercase tracking-wider text-andean-black hover:border-inca-gold transition-colors"
              >
                <SlidersHorizontal className="w-4 h-4 text-inca-gold-dark" />
                Filtros
                {activeFilterCount > 0 && (
                  <span className="bg-inca-gold text-andean-black text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <p className="text-sm text-stone-600" role="status" aria-live="polite">
                <strong className="text-andean-black font-semibold">
                  {filteredProducts.length}
                </strong>{' '}
                {filteredProducts.length === 1
                  ? 'prenda disponible'
                  : 'prendas disponibles'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 flex-1 sm:flex-initial justify-end">
              {/* Buscador en catálogo */}
              <div className="relative flex-1 sm:w-56 md:w-64 min-w-[180px]">
                <Search
                  className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar por nombre o código..."
                  aria-label="Filtrar prendas por texto"
                  className="input-base w-full pl-9 pr-8 py-2 text-xs min-h-[40px]"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    aria-label="Borrar búsqueda"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-andean-black"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Ordenamiento */}
              <label className="sr-only" htmlFor="catalog-sort">
                Ordenar prendas
              </label>
              <select
                id="catalog-sort"
                value={sort}
                onChange={(e) =>
                  setSort(
                    e.target.value as
                      | 'relevance'
                      | 'price_asc'
                      | 'price_desc'
                      | 'newest',
                  )
                }
                className="input-base text-xs py-2 min-h-[40px]"
              >
                <option value="relevance">Destacados</option>
                <option value="price_asc">Precio: menor a mayor</option>
                <option value="price_desc">Precio: mayor a menor</option>
                <option value="newest">Más recientes</option>
              </select>

              {/* Cambio de vista Grid / Lista */}
              <div
                className="hidden sm:flex border border-warm-stone rounded-sm overflow-hidden"
                role="group"
                aria-label="Modo de visualización"
              >
                <button
                  type="button"
                  onClick={() => setView('grid')}
                  aria-label="Vista en cuadrícula"
                  aria-pressed={view === 'grid'}
                  className={`w-10 h-10 flex items-center justify-center transition-colors ${
                    view === 'grid'
                      ? 'bg-andean-black text-inca-gold'
                      : 'bg-white text-stone-500 hover:text-andean-black'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setView('list')}
                  aria-label="Vista en lista"
                  aria-pressed={view === 'list'}
                  className={`w-10 h-10 flex items-center justify-center transition-colors ${
                    view === 'list'
                      ? 'bg-andean-black text-inca-gold'
                      : 'bg-white text-stone-500 hover:text-andean-black'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Chips de filtros activos */}
          {activeFilterCount > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-warm-stone/60">
              {filters.categories.map((cat) => (
                <button
                  key={`cat-${cat}`}
                  type="button"
                  onClick={() =>
                    setFilters((f) => ({
                      ...f,
                      categories: f.categories.filter((c) => c !== cat),
                    }))
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-wool-cream border border-warm-stone rounded-sm text-xs text-andean-black hover:border-wiphala-red"
                >
                  {cat} <X className="w-3 h-3" />
                </button>
              ))}
              {filters.sizes.map((sz) => (
                <button
                  key={`sz-${sz}`}
                  type="button"
                  onClick={() =>
                    setFilters((f) => ({
                      ...f,
                      sizes: f.sizes.filter((s) => s !== sz),
                    }))
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-wool-cream border border-warm-stone rounded-sm text-xs text-andean-black hover:border-wiphala-red"
                >
                  Talla: {sz} <X className="w-3 h-3" />
                </button>
              ))}
              {filters.materials.map((mat) => (
                <button
                  key={`mat-${mat}`}
                  type="button"
                  onClick={() =>
                    setFilters((f) => ({
                      ...f,
                      materials: f.materials.filter((m) => m !== mat),
                    }))
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-wool-cream border border-warm-stone rounded-sm text-xs text-andean-black hover:border-wiphala-red"
                >
                  {mat} <X className="w-3 h-3" />
                </button>
              ))}
              {filters.colors.map((col) => (
                <button
                  key={`col-${col}`}
                  type="button"
                  onClick={() =>
                    setFilters((f) => ({
                      ...f,
                      colors: f.colors.filter((c) => c !== col),
                    }))
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-wool-cream border border-warm-stone rounded-sm text-xs text-andean-black hover:border-wiphala-red"
                >
                  {col} <X className="w-3 h-3" />
                </button>
              ))}
              {filters.maxPrice < CATALOG_PRICE_BOUNDS.max && (
                <button
                  type="button"
                  onClick={() =>
                    setFilters((f) => ({
                      ...f,
                      maxPrice: CATALOG_PRICE_BOUNDS.max,
                    }))
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-wool-cream border border-warm-stone rounded-sm text-xs text-andean-black hover:border-wiphala-red"
                >
                  Hasta {formatPrice(filters.maxPrice, 'USD')} <X className="w-3 h-3" />
                </button>
              )}
              {filters.onlyFavorites && (
                <button
                  type="button"
                  onClick={() =>
                    setFilters((f) => ({ ...f, onlyFavorites: false }))
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-wool-cream border border-warm-stone rounded-sm text-xs text-andean-black hover:border-wiphala-red"
                >
                  Favoritos <X className="w-3 h-3" />
                </button>
              )}
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-semibold text-wiphala-red hover:underline ml-auto"
              >
                Limpiar todo
              </button>
            </div>
          )}
        </div>

        {/* Cuadrícula / Lista de productos */}
        {filteredProducts.length > 0 ? (
          <div className="product-grid-container">
            <div
              className={
                view === 'grid'
                  ? 'cq-product-grid grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-5'
                  : 'flex flex-col gap-5'
              }
            >
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  layout={view}
                  priority={index < 2}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white border border-warm-stone rounded-sm p-12 text-center space-y-4">
            <p className="font-display text-2xl text-andean-black">
              No encontramos prendas con esos filtros
            </p>
            <p className="text-sm text-stone-500 max-w-md mx-auto">
              Nuestra colección oficial actual cuenta con 5 prendas exclusivas
              elaboradas en alpaca peruana. Limpia los filtros para verlas todas.
            </p>
            <button type="button" onClick={resetFilters} className="btn-dark">
              Ver las 5 prendas
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
