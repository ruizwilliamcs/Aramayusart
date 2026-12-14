import { useQuery } from '@tanstack/react-query'
import { PRODUCTS } from '@/data/products'
import type { Product } from '@/types/product'

export type Category = {
  id: string
  name: string
  description: string
  image: string
}

const OFFICIAL_CATEGORIES: Category[] = [
  {
    id: 'chompas',
    name: 'Chompas',
    description: 'Chompas tejidas a mano en 100% Baby Alpaca con diseño contemporáneo.',
    image: '/images/products/chompa-mod-milano/01-principal.webp',
  },
  {
    id: 'ruanas',
    name: 'Ruanas',
    description: 'Ruanas en punto jacquard inspiradas en los tocapus andinos y motivos florales.',
    image: '/images/products/ruana-mod-tocapu/01-principal.webp',
  },
  {
    id: 'accesorios',
    name: 'Accesorios',
    description: 'Gorras doble cara en 100% Baby Alpaca tejidas en punto trenzas.',
    image: '/images/products/gorra-doble-cara/01-principal.webp',
  },
]

export interface ProductQueryParams {
  category?: string
  material?: string
  size?: string
  color?: string
  search?: string
  minPrice?: number
  maxPrice?: number
  sort?: string
  limit?: number
}

function filterAndSortOfficialProducts(params?: ProductQueryParams): Product[] {
  let list = [...PRODUCTS]

  if (params?.category) {
    const cat = params.category.trim().toLowerCase()
    list = list.filter((p) => p.category.toLowerCase() === cat)
  }

  if (params?.material) {
    const mat = params.material.trim().toLowerCase()
    list = list.filter(
      (p) =>
        p.material.toLowerCase().includes(mat) ||
        (p.composition ?? '').toLowerCase().includes(mat),
    )
  }

  if (params?.size) {
    const sz = params.size.trim().toLowerCase()
    list = list.filter((p) => p.sizes.some((s) => s.toLowerCase() === sz))
  }

  if (params?.color) {
    const col = params.color.trim().toLowerCase()
    list = list.filter((p) =>
      (p.colorOptions ?? []).some((c) => c.name.toLowerCase().includes(col)),
    )
  }

  if (params?.search) {
    const q = params.search.trim().toLowerCase()
    list = list.filter((p) => {
      const haystack = [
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
      return haystack.includes(q)
    })
  }

  if (typeof params?.minPrice === 'number') {
    list = list.filter((p) => p.price >= params.minPrice!)
  }

  if (typeof params?.maxPrice === 'number') {
    list = list.filter((p) => p.price <= params.maxPrice!)
  }

  switch (params?.sort) {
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
}

export function useCategoriesQuery() {
  return useQuery<Category[]>({
    queryKey: ['official-categories'],
    queryFn: async () => OFFICIAL_CATEGORIES,
    initialData: OFFICIAL_CATEGORIES,
    staleTime: Infinity,
  })
}

export function useProductsQuery(params?: ProductQueryParams) {
  return useQuery<Product[]>({
    queryKey: ['official-products', params ?? {}],
    queryFn: async () => filterAndSortOfficialProducts(params),
    initialData: () => filterAndSortOfficialProducts(params),
    staleTime: Infinity,
  })
}

export function useFeaturedProductsQuery() {
  return useQuery<Product[]>({
    queryKey: ['official-featured-products'],
    queryFn: async () => PRODUCTS.filter((p) => p.featured),
    initialData: () => PRODUCTS.filter((p) => p.featured),
    staleTime: Infinity,
  })
}
