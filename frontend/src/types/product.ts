export interface ProductImage {
  src: string
  alt: string
  width: number
  height: number
}

export interface ProductColorOption {
  name: string
  hex: string
  swatches?: string[]
  note?: string
}

export interface ReturnPolicySection {
  title: string
  summary: string
  details: { label: string; text: string }[]
}

export interface ProductPricing {
  currentPrice: number
  originalPrice: number | null
  discountEnabled: boolean
}

export interface Product {
  id: string
  slug?: string
  sku?: string
  brand?: string
  name: string
  subtitle?: string
  shortDescription?: string
  description: string
  fullDescription?: string[]
  category: string
  price: number
  currency?: 'USD' | 'PEN'
  originalPrice?: number | null
  discountEnabled?: boolean
  images: string[]
  gallery?: ProductImage[]
  video360?: string
  colors: string[]
  colorOptions?: ProductColorOption[]
  sizes: string[]
  stock: Record<string, Record<string, number>>
  material: string
  composition?: string
  weave?: string
  weight: number
  origin?: string
  craftsmanship?: string
  culturalMeaning?: string
  features?: string[]
  careInstructions?: string[]
  shippingInfo?: string[]
  returnPolicy?: ReturnPolicySection
  availabilityText?: string
  tag?: 'Nuevo' | 'Promo' | 'Destacado'
  model?: string
  featured: boolean
  active: boolean
  createdAt: string
}

export interface CartItem {
  product: Product
  selectedColor: string
  selectedSize: string
  quantity: number
}

export interface FilterState {
  categories: string[]
  colors: string[]
  sizes: string[]
  materials: string[]
  priceMin: number
  priceMax: number
  search: string
  sortBy: 'relevance' | 'price_asc' | 'price_desc' | 'newest'
}
