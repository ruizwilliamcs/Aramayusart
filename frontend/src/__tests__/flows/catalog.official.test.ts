import { describe, it, expect } from 'vitest'
import fs from 'fs'
import path from 'path'
import {
  PRODUCTS,
  getRelatedProducts,
  formatPrice,
} from '@/data/products'
import { NOSOTROS_OFFICIAL } from '@/data/nosotros'
import { ENABLE_VIRTUAL_TRY_ON } from '@/config/features'

const PUBLIC_DIR = path.resolve(__dirname, '../../../public')

describe('Catálogo Oficial de Aramayus Art (5 Prendas)', () => {
  it('contiene exactamente 5 productos únicos', () => {
    expect(PRODUCTS).toHaveLength(5)
    const ids = new Set(PRODUCTS.map((p) => p.id))
    const skus = new Set(PRODUCTS.map((p) => p.sku))
    expect(ids.size).toBe(5)
    expect(skus.size).toBe(5)
  })

  it('incluye únicamente los 5 modelos autorizados de prendas de muestra', () => {
    expect(PRODUCTS.map((p) => p.id)).toEqual([
      'chompa-mod-milano',
      'ruana-mod-luna',
      'ruana-mod-tocapu',
      'ruana-mod-tocapu-tierra',
      'gorra-doble-cara',
    ])
  })

  it('todas las fotografías de los 5 productos son WebP y existen físicamente en public/', () => {
    let totalPhotos = 0
    for (const product of PRODUCTS) {
      expect(product.images.length).toBeGreaterThanOrEqual(4)
      for (const imgPath of product.images) {
        expect(imgPath.endsWith('.webp')).toBe(true)
        const absPath = path.join(PUBLIC_DIR, imgPath.replace(/^\//, ''))
        expect(fs.existsSync(absPath)).toBe(true)
        totalPhotos++
      }
    }
    expect(totalPhotos).toBe(25)
  })

  it('los productos relacionados devuelven exclusivamente las otras 4 prendas', () => {
    for (const product of PRODUCTS) {
      const related = getRelatedProducts(product.id)
      expect(related).toHaveLength(4)
      expect(related.some((r) => r.id === product.id)).toBe(false)
    }
  })

  it('formatea precios correctamente en USD', () => {
    expect(formatPrice(160, 'USD')).toBe('US$ 160.00')
    expect(formatPrice(45, 'USD')).toBe('US$ 45.00')
  })

  it('mantiene el probador virtual oculto mediante Feature Flag', () => {
    expect(ENABLE_VIRTUAL_TRY_ON).toBe(false)
  })

  it('contiene la información oficial completa de informacionart.docx en Nosotros', () => {
    expect(NOSOTROS_OFFICIAL.values).toHaveLength(5)
    expect(NOSOTROS_OFFICIAL.storyParagraphs.length).toBeGreaterThanOrEqual(4)
    expect(NOSOTROS_OFFICIAL.mission.paragraphs.length).toBeGreaterThanOrEqual(2)
    expect(NOSOTROS_OFFICIAL.vision.paragraphs.length).toBeGreaterThanOrEqual(2)
    expect(NOSOTROS_OFFICIAL.environmentalPhilosophy.paragraphs.length).toBeGreaterThanOrEqual(3)

    const brandImages = [
      NOSOTROS_OFFICIAL.heroImage,
      ...Object.values(NOSOTROS_OFFICIAL.storyImages),
    ]
    for (const img of brandImages) {
      expect(img.endsWith('.webp')).toBe(true)
      const absPath = path.join(PUBLIC_DIR, img.replace(/^\//, ''))
      expect(fs.existsSync(absPath)).toBe(true)
    }
  })
})
