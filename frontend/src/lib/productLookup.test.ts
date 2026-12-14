import { describe, it, expect } from 'vitest'
import { findProductById } from './productLookup'
import { resolveProductVideoUrl } from './productAssetPaths'

const products = [
  {
    id: 'chompa-mod-milano',
    sku: 'A648',
    name: 'Chompa Mod Milano',
    model: 'chompa-mod-milano',
    category: 'Chompas',
    price: 160,
    images: ['/images/products/chompa-mod-milano/01-principal.webp'],
    colors: ['#D8C7B0'],
    sizes: ['M', 'L', 'XL'],
    stock: {},
    material: '100% Baby Alpaca',
    weight: 550,
    featured: true,
    active: true,
    createdAt: '',
  },
  {
    id: 'ruana-mod-tocapu',
    sku: 'A246',
    name: 'Ruana Mod Tocapu',
    model: 'ruana-mod-tocapu',
    category: 'Ruanas',
    price: 160,
    images: ['/images/products/ruana-mod-tocapu/01-principal.webp'],
    colors: ['#D4A017'],
    sizes: ['Estándar'],
    stock: {},
    material: '100% Baby Alpaca',
    weight: 500,
    featured: true,
    active: true,
    createdAt: '',
  },
]

describe('productLookup y productAssetPaths', () => {
  it('encuentra producto por id exacto', () => {
    expect(findProductById(products, 'chompa-mod-milano')?.name).toBe(
      'Chompa Mod Milano',
    )
  })

  it('encuentra producto por código SKU', () => {
    expect(findProductById(products, 'A246')?.id).toBe('ruana-mod-tocapu')
  })

  it('encuentra producto por modelo', () => {
    expect(findProductById(products, 'ruana-mod-tocapu')?.sku).toBe('A246')
  })

  it('resuelve el video desde la carpeta real de la imagen del producto', () => {
    const product = {
      id: 'chompa-mod-milano',
      name: 'Chompa Mod Milano',
      model: 'chompa-mod-milano',
      images: ['/images/products/chompa-mod-milano/01-principal.webp'],
      video360: undefined,
    }

    expect(resolveProductVideoUrl(product)).toBe(
      '/images/products/chompa-mod-milano/rotacion-360.mp4',
    )
  })
})
