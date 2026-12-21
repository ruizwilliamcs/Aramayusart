import { describe, it, expect, vi, afterEach } from 'vitest'
import React, { act } from 'react'
import { createRoot } from 'react-dom/client'
import fs from 'fs'
import path from 'path'
import {
  HERO_SLIDER_CONFIG,
  SLIDE_INTERVAL,
  heroSlides,
} from '@/data/heroSlides'
import { HeroSlider } from '@/components/home/HeroSlider'

const PUBLIC_DIR = path.resolve(__dirname, '../../../public')
const HERO_COMPONENT_PATH = path.resolve(
  __dirname,
  '../../components/home/HeroSlider.tsx',
)
const VALID_INTERNAL_ROUTES = new Set(['/catalogo', '/nosotros'])

function parseSrcSetPaths(srcSet: string): string[] {
  return srcSet
    .split(',')
    .map((entry) => entry.trim().split(/\s+/)[0])
    .filter(Boolean)
}

function mockMatchMedia(matches: boolean) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  })
}

afterEach(() => {
  vi.useRealTimers()
  document.body.innerHTML = ''
})

describe('HeroSlider — Configuración, textos auténticos y recursos WebP de Aramayus Art', () => {
  it('contiene exactamente 4 banners únicos con intervalo de 4000 ms (ciclo de 16 s)', () => {
    expect(heroSlides).toHaveLength(4)
    expect(SLIDE_INTERVAL).toBe(4000)
    expect(HERO_SLIDER_CONFIG.autoplayIntervalMs).toBe(4000)
    expect(heroSlides.length * HERO_SLIDER_CONFIG.autoplayIntervalMs).toBe(16000)
    expect(HERO_SLIDER_CONFIG.transitionDurationMs).toBeGreaterThanOrEqual(500)
    expect(HERO_SLIDER_CONFIG.transitionDurationMs).toBeLessThanOrEqual(700)

    const ids = new Set(heroSlides.map((slide) => slide.id))
    expect(ids.size).toBe(4)
  })

  it('usa únicamente rutas existentes del proyecto y textos auténticos de Aramayus Art', () => {
    const allText = heroSlides
      .map((s) => `${s.eyebrow} ${s.title} ${s.subtitle} ${s.description}`)
      .join(' ')
      .toLowerCase()

    // No debe incorporar conceptos ausentes del contenido oficial vigente
    expect(allText).not.toContain('chaska qocha')

    for (const slide of heroSlides) {
      expect(VALID_INTERNAL_ROUTES.has(slide.buttonLink)).toBe(true)
      const titleWords = slide.title.trim().split(/\s+/).length
      expect(titleWords).toBeGreaterThanOrEqual(3)
      expect(titleWords).toBeLessThanOrEqual(7)
      expect(slide.subtitle.trim().length).toBeGreaterThan(3)
      expect(slide.description.trim().length).toBeGreaterThan(10)
      expect(slide.buttonText.trim().length).toBeGreaterThan(3)
      expect(slide.imageAlt.trim().length).toBeGreaterThan(10)
    }
  })

  it('elimina el botón visible de Play/Pause y respeta prefers-reduced-motion', () => {
    const source = fs.readFileSync(HERO_COMPONENT_PATH, 'utf8')
    expect(source).not.toContain('pauseButton')
    expect(source).toContain('srPauseButton')
    expect(source).toContain('prefers-reduced-motion: reduce')
    expect(source).not.toContain('next/font/google')
  })

  it('avanza automáticamente cada 4000 ms en ciclo infinito de 16 s y pausa con prefers-reduced-motion', () => {
    ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
    vi.useFakeTimers()
    mockMatchMedia(false)

    const container = document.createElement('div')
    document.body.appendChild(container)
    const root = createRoot(container)

    act(() => {
      root.render(React.createElement(HeroSlider))
    })

    const getActiveIndex = () => {
      const slides = Array.from(container.querySelectorAll('[data-slide-index]'))
      return slides.findIndex((el) => el.getAttribute('data-slide-active') === 'true')
    }

    expect(getActiveIndex()).toBe(0)

    act(() => {
      vi.advanceTimersByTime(4000)
    })
    expect(getActiveIndex()).toBe(1)

    act(() => {
      vi.advanceTimersByTime(4000)
    })
    expect(getActiveIndex()).toBe(2)

    act(() => {
      vi.advanceTimersByTime(4000)
    })
    expect(getActiveIndex()).toBe(3)

    act(() => {
      vi.advanceTimersByTime(4000)
    })
    expect(getActiveIndex()).toBe(0)

    act(() => {
      root.unmount()
    })

    // Verificar pausa automática cuando prefers-reduced-motion está activo
    mockMatchMedia(true)
    const reducedContainer = document.createElement('div')
    document.body.appendChild(reducedContainer)
    const reducedRoot = createRoot(reducedContainer)

    act(() => {
      reducedRoot.render(React.createElement(HeroSlider))
    })

    act(() => {
      vi.advanceTimersByTime(12000)
    })
    const activeAfterReduced = Array.from(
      reducedContainer.querySelectorAll('[data-slide-index]'),
    ).findIndex((el) => el.getAttribute('data-slide-active') === 'true')
    expect(activeAfterReduced).toBe(0)

    act(() => {
      reducedRoot.unmount()
    })
  })

  it('todas las fotografías de escritorio, móvil y variantes srcset son WebP y existen en public/', () => {
    for (const slide of heroSlides) {
      const allPaths = [
        slide.image,
        slide.mobileImage,
        ...parseSrcSetPaths(slide.imageSrcSet),
        ...parseSrcSetPaths(slide.mobileImageSrcSet),
      ]

      for (const assetPath of allPaths) {
        expect(assetPath.endsWith('.webp')).toBe(true)
        const absPath = path.join(PUBLIC_DIR, assetPath.replace(/^\//, ''))
        expect(fs.existsSync(absPath)).toBe(true)
      }
    }
  })
})
