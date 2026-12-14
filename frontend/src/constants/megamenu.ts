export interface SubCategory {
  label: string
  href: string
  highlight?: boolean
}

export interface PhotoCard {
  label: string
  image: string
  href: string
}

export interface Collection {
  label: string
  href: string
}

export interface CategoryPanel {
  id: string
  subHeading: string
  subcategories: SubCategory[]
  lookbook?: { image: string; label: string }
  sectionTitle: string
  photos: PhotoCard[]
  collectionsTitle?: string
  collections?: Collection[]
}

export const MAIN_CATEGORIES = [
  { label: 'Chompas', panelId: 'chompas' },
  { label: 'Ruanas', panelId: 'ruanas' },
  { label: 'Accesorios', panelId: 'accesorios' },
  { label: 'Fibras naturales', panelId: 'tejidos' },
]

export const SECONDARY_LINKS = [
  { label: 'Catálogo completo', href: '/catalogo' },
  { label: 'Sobre nosotros', href: '/nosotros' },
  { label: 'Contacto', href: '/contacto' },
]

export const PANELS: CategoryPanel[] = [
  {
    id: 'chompas',
    subHeading: 'Chompas de Alpaca',
    subcategories: [
      { label: 'Ver todas las chompas', href: '/catalogo?category=Chompas', highlight: true },
      { label: 'Chompa Mod Milano', href: '/producto/chompa-mod-milano' },
    ],
    sectionTitle: 'Prenda destacada',
    photos: [
      {
        label: 'Chompa Mod Milano',
        image: '/images/products/chompa-mod-milano/01-principal.webp',
        href: '/producto/chompa-mod-milano',
      },
      {
        label: 'Detalle de tejido',
        image: '/images/products/chompa-mod-milano/06-detalle-tejido.webp',
        href: '/producto/chompa-mod-milano',
      },
    ],
  },
  {
    id: 'ruanas',
    subHeading: 'Ruanas Jacquard',
    subcategories: [
      { label: 'Ver todas las ruanas', href: '/catalogo?category=Ruanas', highlight: true },
      { label: 'Ruana Mod Luna', href: '/producto/ruana-mod-luna' },
      { label: 'Ruana Mod Tocapu', href: '/producto/ruana-mod-tocapu' },
      { label: 'Ruana Mod Tocapu Tierra', href: '/producto/ruana-mod-tocapu-tierra' },
    ],
    sectionTitle: 'Colección de Ruanas',
    photos: [
      {
        label: 'Ruana Mod Luna',
        image: '/images/products/ruana-mod-luna/01-principal.webp',
        href: '/producto/ruana-mod-luna',
      },
      {
        label: 'Ruana Mod Tocapu',
        image: '/images/products/ruana-mod-tocapu/01-principal.webp',
        href: '/producto/ruana-mod-tocapu',
      },
      {
        label: 'Ruana Mod Tocapu Tierra',
        image: '/images/products/ruana-mod-tocapu-tierra/01-principal.webp',
        href: '/producto/ruana-mod-tocapu-tierra',
      },
    ],
  },
  {
    id: 'accesorios',
    subHeading: 'Accesorios de Invierno',
    subcategories: [
      { label: 'Ver todos los accesorios', href: '/catalogo?category=Accesorios', highlight: true },
      { label: 'Gorra Doble Cara', href: '/producto/gorra-doble-cara' },
    ],
    sectionTitle: 'Accesorios en Baby Alpaca',
    photos: [
      {
        label: 'Gorra Doble Cara',
        image: '/images/products/gorra-doble-cara/01-principal.webp',
        href: '/producto/gorra-doble-cara',
      },
      {
        label: 'Combinaciones bicolor',
        image: '/images/products/gorra-doble-cara/02-turquesa-azul.webp',
        href: '/producto/gorra-doble-cara',
      },
    ],
  },
  {
    id: 'tejidos',
    subHeading: 'Por composición real',
    subcategories: [
      { label: '100% Baby Alpaca', href: '/catalogo?material=100%25%20Baby%20Alpaca', highlight: true },
      { label: 'Mezcla Alpaca (50%)', href: '/catalogo?material=Mezcla%20Alpaca%20(50%25)' },
    ],
    sectionTitle: 'Origen Andino',
    photos: [
      {
        label: '100% Baby Alpaca',
        image: '/images/products/ruana-mod-tocapu-tierra/02-maniqui-frente.webp',
        href: '/catalogo?material=100%25%20Baby%20Alpaca',
      },
      {
        label: 'Mezcla Alpaca',
        image: '/images/products/ruana-mod-luna/03-maniqui-frente.webp',
        href: '/catalogo?material=Mezcla%20Alpaca%20(50%25)',
      },
    ],
  },
]
