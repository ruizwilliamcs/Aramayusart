'use client'

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type TouchEvent,
} from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import {
  HERO_SLIDER_CONFIG,
  SLIDE_INTERVAL,
  heroSlides,
  type HeroButtonVariant,
  type HeroSlideConfig,
} from '@/data/heroSlides'
import styles from './HeroSlider.module.css'

const BUTTON_CLASS_MAP: Record<HeroButtonVariant, string> = {
  dark: styles.btnDark,
  earth: styles.btnEarth,
  gold: styles.btnGold,
  light: styles.btnLight,
}

const ALIGN_ITEMS_MAP = {
  left: 'flex-start',
  center: 'center',
  right: 'flex-end',
} as const

export interface HeroSliderProps {
  slides?: HeroSlideConfig[]
  autoplayIntervalMs?: number
}

export function HeroSlider({
  slides = heroSlides,
  autoplayIntervalMs = SLIDE_INTERVAL,
}: HeroSliderProps) {
  const totalSlides = slides.length
  const [activeIndex, setActiveIndex] = useState(0)
  const [isUserPaused, setIsUserPaused] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isKeyboardFocus, setIsKeyboardFocus] = useState(false)
  const [isTabHidden, setIsTabHidden] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [manualAnnouncement, setManualAnnouncement] = useState(false)

  // Carga progresiva: inicialmente solo la diapositiva 0; luego se precarga la siguiente
  // antes de cada transición, evitando descargas innecesarias y espacios vacíos.
  const [loadedSlides, setLoadedSlides] = useState<Set<number>>(
    () => new Set([0]),
  )

  const swipeStartXRef = useRef<number | null>(null)
  const swipeStartYRef = useRef<number | null>(null)
  const lastSwipeTimestampRef = useRef(0)
  const resetKeyRef = useRef(0)
  const [timerResetTick, setTimerResetTick] = useState(0)

  const markSlideLoaded = useCallback((index: number) => {
    setLoadedSlides((prev) => {
      if (prev.has(index)) return prev
      const next = new Set(prev)
      next.add(index)
      return next
    })
  }, [])

  // Pausar automáticamente cuando la pestaña del navegador no está activa
  useEffect(() => {
    if (typeof document === 'undefined') return
    const handleVisibilityChange = () => {
      setIsTabHidden(document.hidden)
    }
    handleVisibilityChange()
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  // Pausar automáticamente cuando el usuario prefiere movimiento reducido
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncPreference = () => setPrefersReducedMotion(mediaQuery.matches)
    syncPreference()

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', syncPreference)
      return () => mediaQuery.removeEventListener('change', syncPreference)
    }
    mediaQuery.addListener(syncPreference)
    return () => mediaQuery.removeListener(syncPreference)
  }, [])

  // Precargar la siguiente diapositiva antes de su transición (respetando <picture>
  // para que el navegador descargue únicamente la variante correspondiente al viewport)
  useEffect(() => {
    if (totalSlides <= 1) return
    const nextIndex = (activeIndex + 1) % totalSlides
    const preloadTimer = window.setTimeout(() => {
      markSlideLoaded(nextIndex)
    }, Math.min(1200, Math.floor(autoplayIntervalMs / 3)))

    return () => window.clearTimeout(preloadTimer)
  }, [activeIndex, autoplayIntervalMs, markSlideLoaded, totalSlides])

  const goToSlide = useCallback(
    (targetIndex: number, isManual = true) => {
      if (totalSlides === 0) return
      const normalized = ((targetIndex % totalSlides) + totalSlides) % totalSlides
      markSlideLoaded(normalized)
      markSlideLoaded((normalized + 1) % totalSlides)
      setActiveIndex(normalized)
      if (isManual) {
        setManualAnnouncement(true)
        resetKeyRef.current += 1
        setTimerResetTick(resetKeyRef.current)
      }
    },
    [markSlideLoaded, totalSlides],
  )

  const goNext = useCallback(
    (isManual = true) => {
      goToSlide(activeIndex + 1, isManual)
    },
    [activeIndex, goToSlide],
  )

  const goPrev = useCallback(
    (isManual = true) => {
      goToSlide(activeIndex - 1, isManual)
    },
    [activeIndex, goToSlide],
  )

  // Reproducción automática infinita cada 4000 ms (ciclo completo de 16 s para 4 banners).
  // Pausa al pasar el cursor, interactuar con teclado, ocultar pestaña, preferir
  // movimiento reducido o activar el control accesible mediante teclado.
  const isAutoplayPaused =
    isUserPaused ||
    isHovered ||
    isKeyboardFocus ||
    isTabHidden ||
    prefersReducedMotion ||
    totalSlides <= 1

  useEffect(() => {
    if (isAutoplayPaused) return

    const timerId = window.setInterval(() => {
      setManualAnnouncement(false)
      setActiveIndex((prev) => {
        const next = (prev + 1) % totalSlides
        markSlideLoaded(next)
        return next
      })
    }, autoplayIntervalMs)

    return () => window.clearInterval(timerId)
  }, [
    autoplayIntervalMs,
    isAutoplayPaused,
    markSlideLoaded,
    timerResetTick,
    totalSlides,
  ])

  // Navegación mediante teclado
  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    setIsKeyboardFocus(true)
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goNext(true)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goPrev(true)
    } else if (event.key === 'Home') {
      event.preventDefault()
      goToSlide(0, true)
    } else if (event.key === 'End') {
      event.preventDefault()
      goToSlide(totalSlides - 1, true)
    }
  }

  const finishSwipe = (endX: number, endY: number) => {
    const startX = swipeStartXRef.current
    const startY = swipeStartYRef.current
    swipeStartXRef.current = null
    swipeStartYRef.current = null

    if (startX === null || startY === null) return
    const now = Date.now()
    if (now - lastSwipeTimestampRef.current < 250) return

    const deltaX = endX - startX
    const deltaY = endY - startY

    if (
      Math.abs(deltaX) >= HERO_SLIDER_CONFIG.swipeThresholdPx &&
      Math.abs(deltaX) > Math.abs(deltaY) * 1.2
    ) {
      lastSwipeTimestampRef.current = now
      if (deltaX < 0) {
        goNext(true)
      } else {
        goPrev(true)
      }
    }
  }

  // Navegación táctil y por gestos de arrastre horizontal sin bloquear scroll vertical
  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0]
    if (!touch) return
    swipeStartXRef.current = touch.clientX
    swipeStartYRef.current = touch.clientY
  }

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.changedTouches[0]
    if (!touch) return
    finishSwipe(touch.clientX, touch.clientY)
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return
    const target = event.target as HTMLElement | null
    if (target?.closest('a, button')) return
    swipeStartXRef.current = event.clientX
    swipeStartYRef.current = event.clientY
  }

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    finishSwipe(event.clientX, event.clientY)
  }

  const togglePause = () => {
    setIsUserPaused((prev) => !prev)
    setManualAnnouncement(true)
  }

  if (totalSlides === 0) return null

  const currentSlide = slides[activeIndex]

  return (
    <section
      aria-roledescription="carrusel"
      aria-label="Presentación principal de Aramayus Art"
      className={styles.sliderRoot}
      style={
        {
          '--hero-transition-ms': `${HERO_SLIDER_CONFIG.transitionDurationMs}ms`,
        } as CSSProperties
      }
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={(event) => {
        if (event.target.matches(':focus-visible')) {
          setIsKeyboardFocus(true)
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsKeyboardFocus(false)
        }
      }}
      onKeyDown={handleKeyDown}
    >
      {/* Región accesible para anunciar cambios manuales sin saturar durante autoplay */}
      <p
        className="sr-only"
        aria-live={manualAnnouncement ? 'polite' : 'off'}
        aria-atomic="true"
      >
        Banner {activeIndex + 1} de {totalSlides}: {currentSlide.title}.{' '}
        {currentSlide.subtitle}.
      </p>

      <div
        className={styles.viewport}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        <div className={styles.slidesTrack}>
          {slides.map((slide, index) => {
            const isActive = index === activeIndex
            const isFirst = index === 0
            const shouldMountImage = isFirst || isActive || loadedSlides.has(index)
            const HeadingTag = isFirst ? 'h1' : 'h2'

            const slideStyle = {
              '--hero-backdrop': slide.backdropColor,
              '--hero-focal': slide.focalPoint,
              '--hero-mobile-focal': slide.mobileFocalPoint,
              '--hero-overlay-intensity': String(slide.overlayIntensity),
              '--hero-left': slide.horizontalOffset,
              '--hero-top': slide.verticalOffset,
              '--hero-width': slide.contentWidth,
              '--hero-text-align': slide.textAlign,
              '--hero-align-items': ALIGN_ITEMS_MAP[slide.textAlign],
              '--hero-accent-bg': slide.accentColor,
              '--hero-accent-fg': slide.accentTextColor,
            } as CSSProperties

            const desktopToneClass =
              slide.textColor === 'light' ? styles.toneLight : styles.toneDark
            const mobileToneClass =
              slide.mobileTextColor === 'light'
                ? styles.mobileToneLight
                : styles.mobileToneDark

            return (
              <article
                key={slide.id}
                id={`hero-slide-${slide.id}`}
                role="group"
                aria-roledescription="diapositiva"
                aria-label={`${index + 1} de ${totalSlides}: ${slide.title}`}
                aria-hidden={!isActive}
                className={`${styles.slide} ${isActive ? styles.slideActive : ''}`}
                style={slideStyle}
                data-slide-index={index}
                data-slide-active={isActive ? 'true' : 'false'}
              >
                <div className={styles.stage}>
                  {shouldMountImage && (
                    <picture className={styles.picture}>
                      <source
                        media="(max-width: 767px)"
                        srcSet={slide.mobileImageSrcSet}
                        sizes="100vw"
                        type="image/webp"
                      />
                      <img
                        src={slide.image}
                        srcSet={slide.imageSrcSet}
                        sizes="(max-width: 767px) 100vw, (min-width: 2134px) 2133px, 100vw"
                        alt={slide.imageAlt}
                        width={1920}
                        height={720}
                        loading={isFirst ? 'eager' : 'lazy'}
                        decoding={isFirst ? 'sync' : 'async'}
                        fetchPriority={isFirst ? 'high' : 'low'}
                        draggable={false}
                        className={styles.image}
                      />
                    </picture>
                  )}

                  {slide.overlayIntensity > 0 && (
                    <div className={styles.overlay} aria-hidden="true" />
                  )}

                  <div
                    className={`${styles.content} ${desktopToneClass} ${mobileToneClass}`}
                  >
                    <p className={styles.eyebrow}>{slide.eyebrow}</p>

                    <HeadingTag className={styles.title}>
                      {slide.title}
                    </HeadingTag>

                    <p className={styles.subtitleBand}>{slide.subtitle}</p>

                    <p className={styles.description}>{slide.description}</p>

                    <div className={styles.ctaWrapper}>
                      <Link
                        href={slide.buttonLink}
                        tabIndex={isActive ? 0 : -1}
                        className={`${styles.ctaButton} ${BUTTON_CLASS_MAP[slide.buttonStyle]}`}
                      >
                        {slide.buttonText}
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {/* Flechas laterales discretas (visibles en hover o foco de teclado) */}
        <button
          type="button"
          onClick={() => goPrev(true)}
          aria-label="Ver banner anterior"
          className={`${styles.navArrow} ${styles.navPrev}`}
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => goNext(true)}
          aria-label="Ver banner siguiente"
          className={`${styles.navArrow} ${styles.navNext}`}
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Indicadores circulares inferiores centrados (estilo minimalista Amano Yarns)
          + control accesible de pausa/reanudación visible únicamente al recibir foco de teclado */}
      <div className={styles.controlsBar}>
        <div
          className={styles.dotsList}
          role="tablist"
          aria-label="Seleccionar banner principal"
        >
          {slides.map((slide, index) => {
            const isActive = index === activeIndex
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`hero-slide-${slide.id}`}
                aria-label={`Ir al banner ${index + 1} de ${totalSlides}: ${slide.title}`}
                onClick={() => goToSlide(index, true)}
                className={`${styles.dotButton} ${isActive ? styles.dotButtonActive : ''}`}
              >
                <span className={styles.dotVisual} aria-hidden="true" />
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={togglePause}
          aria-pressed={isUserPaused}
          aria-label={
            isUserPaused
              ? 'Reanudar reproducción automática de banners'
              : 'Pausar reproducción automática de banners'
          }
          className={styles.srPauseButton}
        >
          {isUserPaused
            ? 'Reanudar reproducción automática de banners'
            : 'Pausar reproducción automática de banners'}
        </button>
      </div>
    </section>
  )
}
