/**
 * Configuración centralizada del Hero Slider de Aramayus Art.
 *
 * Modifica este archivo para actualizar fotografías, textos, enlaces,
 * posicionamiento, colores o el intervalo de reproducción automática
 * sin alterar la lógica del componente HeroSlider.
 *
 * Contenidos respaldados en:
 * - informacionart.docx (historia, misión, visión y filosofía ambiental)
 * - prendas de muestra/*.docx (5 prendas oficiales autorizadas)
 */

/** Intervalo automático centralizado por banner en milisegundos (4 s × 4 banners = 16 s) */
export const SLIDE_INTERVAL = 4000

export const HERO_SLIDER_CONFIG = {
  /** Intervalo automático por banner en milisegundos (4 banners × 4000 ms = 16 s) */
  autoplayIntervalMs: SLIDE_INTERVAL,
  /** Duración de la transición visual crossfade suave en milisegundos (500–700 ms) */
  transitionDurationMs: 650,
  /** Distancia mínima horizontal en px para activar cambio por gesto táctil */
  swipeThresholdPx: 45,
} as const

export type HeroHorizontalPosition = 'left' | 'right' | 'center'
export type HeroVerticalPosition = 'top' | 'center' | 'bottom'
export type HeroTextAlign = 'left' | 'center' | 'right'
export type HeroTextColor = 'dark' | 'light'
export type HeroButtonVariant = 'dark' | 'gold' | 'light' | 'earth'

export interface HeroSlideConfig {
  id: number
  slug: string
  /** Fotografía panorámica de escritorio (WebP 1920×720, proporción 8:3) */
  image: string
  /** Variantes responsivas de escritorio para srcset */
  imageSrcSet: string
  /** Fotografía vertical optimizada para móvil (WebP 1080×1350, proporción 4:5) */
  mobileImage: string
  /** Variantes responsivas móviles para srcset */
  mobileImageSrcSet: string
  /** Texto alternativo descriptivo y accesible */
  imageAlt: string
  /** Antetítulo breve superior */
  eyebrow: string
  /** Título principal en tipografía artesanal */
  title: string
  /** Subtítulo destacado en banda editorial */
  subtitle: string
  /** Texto descriptivo complementario */
  description: string
  /** Etiqueta del botón CTA */
  buttonText: string
  /** Ruta real interna del proyecto */
  buttonLink: string
  /** Zona horizontal del bloque de texto en escritorio */
  textPosition: HeroHorizontalPosition
  /** Coordenada horizontal relativa (%) respecto al lienzo panorámico */
  horizontalOffset: string
  /** Alineación vertical del bloque de texto en escritorio */
  verticalPosition: HeroVerticalPosition
  /** Coordenada vertical relativa (%) respecto al lienzo panorámico */
  verticalOffset: string
  /** Ancho relativo (%) del bloque de texto en escritorio */
  contentWidth: string
  /** Alineación tipográfica del bloque en escritorio */
  textAlign: HeroTextAlign
  /** Esquema de color del texto principal */
  textColor: HeroTextColor
  /** Color de la banda editorial del subtítulo */
  accentColor: string
  /** Color del texto dentro de la banda del subtítulo */
  accentTextColor: string
  /** Estilo visual del botón CTA */
  buttonStyle: HeroButtonVariant
  /** Intensidad de superposición sutil sobre la imagen (0 a 1) */
  overlayIntensity: number
  /** Color ambiental de respaldo para pantallas ultrawide y carga progresiva */
  backdropColor: string
  /** Punto focal de la fotografía en escritorio (CSS object-position) */
  focalPoint: string
  /** Punto focal de la fotografía en móvil (CSS object-position) */
  mobileFocalPoint: string
  /** Tono de contraste del bloque inferior en móvil */
  mobileTextColor: HeroTextColor
}

export const heroSlides: HeroSlideConfig[] = [
  {
    id: 1,
    slug: 'identidad-de-marca',
    image: '/images/hero/banner-01-identidad.webp',
    imageSrcSet:
      '/images/hero/banner-01-identidad-960w.webp 960w, /images/hero/banner-01-identidad-1280w.webp 1280w, /images/hero/banner-01-identidad.webp 1920w',
    mobileImage: '/images/hero/banner-01-mobile.webp',
    mobileImageSrcSet:
      '/images/hero/banner-01-mobile-480w.webp 480w, /images/hero/banner-01-mobile-720w.webp 720w, /images/hero/banner-01-mobile.webp 1080w',
    imageAlt:
      'Modelo luciendo Chompa Mod Milano tejida a mano en 100% Baby Alpaca beige sobre fondo neutro cálido — Aramayus Art',
    eyebrow: 'Aramayus Art · Cusco, Perú',
    title: 'EL ARTE DE LOS ANDES',
    subtitle: 'Tejido en cada creación desde Cusco',
    description:
      'Más de 20 años fusionando herencia textil cusqueña, diseño contemporáneo y noble fibra de alpaca.',
    buttonText: 'EXPLORAR COLECCIÓN',
    buttonLink: '/catalogo',
    textPosition: 'right',
    horizontalOffset: '45%',
    verticalPosition: 'center',
    verticalOffset: '50%',
    contentWidth: '50%',
    textAlign: 'center',
    textColor: 'dark',
    accentColor: '#9A5438',
    accentTextColor: '#FAF6EF',
    buttonStyle: 'dark',
    overlayIntensity: 0,
    backdropColor: '#EAE2D6',
    focalPoint: 'left center',
    mobileFocalPoint: 'center top',
    mobileTextColor: 'dark',
  },
  {
    id: 2,
    slug: 'coleccion-de-prendas',
    image: '/images/hero/banner-02-coleccion.webp',
    imageSrcSet:
      '/images/hero/banner-02-coleccion-960w.webp 960w, /images/hero/banner-02-coleccion-1280w.webp 1280w, /images/hero/banner-02-coleccion.webp 1920w',
    mobileImage: '/images/hero/banner-02-mobile.webp',
    mobileImageSrcSet:
      '/images/hero/banner-02-mobile-480w.webp 480w, /images/hero/banner-02-mobile-720w.webp 720w, /images/hero/banner-02-mobile.webp 1080w',
    imageAlt:
      'Colección oficial de ruanas artesanales Aramayus Art: Ruana Mod Tocapu, Ruana Mod Tocapu Tierra y Ruana Mod Luna en punto jacquard',
    eyebrow: 'Colección oficial · 5 prendas artesanales',
    title: 'CHOMPAS, RUANAS Y ACCESORIOS',
    subtitle: 'Tocapu, Luna, Milano y Gorra Doble Cara',
    description:
      'Diseños en 100% Baby Alpaca y punto jacquard inspirados en la Mama Qoya, los tocapus y las flores andinas.',
    buttonText: 'VER EL CATÁLOGO',
    buttonLink: '/catalogo',
    textPosition: 'left',
    horizontalOffset: '4.5%',
    verticalPosition: 'center',
    verticalOffset: '50%',
    contentWidth: '42%',
    textAlign: 'center',
    textColor: 'dark',
    accentColor: '#2D5A3D',
    accentTextColor: '#FAF6EF',
    buttonStyle: 'earth',
    overlayIntensity: 0,
    backdropColor: '#F3EDE3',
    focalPoint: 'right center',
    mobileFocalPoint: 'center top',
    mobileTextColor: 'dark',
  },
  {
    id: 3,
    slug: 'arte-textil-y-materiales',
    image: '/images/hero/banner-03-arte-textil.webp',
    imageSrcSet:
      '/images/hero/banner-03-arte-textil-960w.webp 960w, /images/hero/banner-03-arte-textil-1280w.webp 1280w, /images/hero/banner-03-arte-textil.webp 1920w',
    mobileImage: '/images/hero/banner-03-mobile.webp',
    mobileImageSrcSet:
      '/images/hero/banner-03-mobile-480w.webp 480w, /images/hero/banner-03-mobile-720w.webp 720w, /images/hero/banner-03-mobile.webp 1080w',
    imageAlt:
      'Manos de artesana cusqueña tejiendo fibra natural de alpaca con agujas bajo luz cálida natural',
    eyebrow: 'Tejido a mano · Punto jacquard y trenzas',
    title: 'ARQUITECTURA TEXTIL EN BABY ALPACA',
    subtitle: 'Herencia de tejido manual y tintes naturales',
    description:
      'Suavidad, ligereza y calidez natural elaboradas en Perú con técnicas heredadas de generación en generación.',
    buttonText: 'DESCUBRE EL PROCESO',
    buttonLink: '/nosotros',
    textPosition: 'right',
    horizontalOffset: '48%',
    verticalPosition: 'center',
    verticalOffset: '50%',
    contentWidth: '47%',
    textAlign: 'center',
    textColor: 'light',
    accentColor: '#C8860A',
    accentTextColor: '#1A0A00',
    buttonStyle: 'gold',
    overlayIntensity: 0.08,
    backdropColor: '#1E130C',
    focalPoint: 'left center',
    mobileFocalPoint: 'center top',
    mobileTextColor: 'light',
  },
  {
    id: 4,
    slug: 'filosofia-y-proposito',
    image: '/images/hero/banner-04-filosofia.webp',
    imageSrcSet:
      '/images/hero/banner-04-filosofia-960w.webp 960w, /images/hero/banner-04-filosofia-1280w.webp 1280w, /images/hero/banner-04-filosofia.webp 1920w',
    mobileImage: '/images/hero/banner-04-mobile.webp',
    mobileImageSrcSet:
      '/images/hero/banner-04-mobile-480w.webp 480w, /images/hero/banner-04-mobile-720w.webp 720w, /images/hero/banner-04-mobile.webp 1080w',
    imageAlt:
      'Paisaje de nevado y laguna altoandina en Cusco acompañado de prendas en 100% Baby Alpaca: Ruana Mod Tocapu Tierra y Gorra Doble Cara',
    eyebrow: 'Moda consciente · Ecosistema andino',
    title: 'HERENCIA FAMILIAR Y MODA CONSCIENTE',
    subtitle: 'Junto a comunidades criadoras y artesanos',
    description:
      'Valoramos la crianza responsable de camélidos, el trabajo humano y el cuidado de los Andes del Perú.',
    buttonText: 'CONOCE NUESTRA HISTORIA',
    buttonLink: '/nosotros',
    textPosition: 'left',
    horizontalOffset: '5%',
    verticalPosition: 'center',
    verticalOffset: '50%',
    contentWidth: '58%',
    textAlign: 'left',
    textColor: 'light',
    accentColor: '#8B3A2B',
    accentTextColor: '#FAF6EF',
    buttonStyle: 'light',
    overlayIntensity: 0.06,
    backdropColor: '#1A1611',
    focalPoint: 'center center',
    mobileFocalPoint: 'center top',
    mobileTextColor: 'light',
  },
]
