import type { Product, ReturnPolicySection } from '@/types/product'
import { formatCurrency } from '@/lib/pricing'

/**
 * Política de envíos y devoluciones oficial extraída textualmente
 * de las fichas técnicas (.docx) en "prendas de muestra".
 */
export const OFFICIAL_SHIPPING_INFO: string[] = [
  'Envíos rápidos desde EE. UU.',
  'Envío gratuito en todos los pedidos dentro de EE. UU., Canadá, Australia, Reino Unido y la UE.',
  'Las devoluciones deben recibirse en un plazo de 5 días desde la entrega.',
]

export const OFFICIAL_RETURN_POLICY: ReturnPolicySection = {
  title: 'Política de Devoluciones (Clientes de Estados Unidos)',
  summary:
    'Las devoluciones deben recibirse en un plazo de 5 días desde la entrega para ser elegibles para un reembolso completo.',
  details: [
    {
      label: 'Plazo',
      text: 'Los artículos deben llegar a nuestro almacén en un plazo de 5 días tras la entrega para ser elegibles para un reembolso completo. Las devoluciones recibidas fuera de este plazo serán devueltas.',
    },
    {
      label: 'Tiempo de procesamiento y reembolsos',
      text: 'Agradecemos que permita hasta 10 días hábiles para que su devolución sea procesada una vez recibida. Tras el procesamiento, los reembolsos se emitirán al método de pago original en aproximadamente 5 días hábiles.',
    },
    {
      label: 'Elegible para devoluciones',
      text: '(a) Sin usar, sin lavar, en su estado original, con etiquetas puestas. (b) Los artículos con tiras higiénicas deben estar sin usar y con la tira intacta. (c) Los artículos con etiquetas de cuidado o folletos deben estar sin usar, sin cortar, en su estado original con todos los embalajes y sellos intactos.',
    },
    {
      label: 'No elegibles para devoluciones',
      text: 'Artículos pequeños y livianos.',
    },
    {
      label: 'Coste de envío de devolución',
      text: 'Se aplica un coste de envío de devolución de US$ 10 a todas las devoluciones.',
    },
    {
      label: 'Cambios',
      text: 'Los cambios son gratuitos y se procesan como un nuevo pedido.',
    },
    {
      label: 'Devoluciones en tienda',
      text: 'Dentro de un plazo de 48 horas.',
    },
    {
      label: 'Reembolsos',
      text: 'Reembolsaremos todos los pagos recibidos de usted, incluido el coste de la entrega estándar menos costosa ofrecida, sin demoras indebidas y a más tardar 14 días naturales a partir del día en que recibamos los productos devueltos o usted proporcione pruebas de haberlos enviado, lo que ocurra antes. Se utilizará el mismo medio de pago de la transacción original sin tasas adicionales.',
    },
  ],
}

export const OFFICIAL_CARE_INSTRUCTIONS: string[] = [
  'Lavar en seco o a mano con agua fría.',
  'Evitar la fricción.',
  'Evitar agua caliente.',
  'No requiere lavado frecuente.',
]

/**
 * Fuente única de verdad del catálogo oficial de Aramayus Art.
 * Contiene EXCLUSIVAMENTE las 5 prendas autorizadas de la carpeta "prendas de muestra",
 * con especificaciones reales extraídas de sus documentos Word (.docx)
 * y fotografías convertidas a WebP.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'chompa-mod-milano',
    slug: 'chompa-mod-milano',
    sku: 'A648',
    brand: 'Aramayus Art',
    name: 'Chompa Mod Milano',
    model: 'chompa-mod-milano',
    category: 'Chompas',
    price: 160,
    originalPrice: null,
    discountEnabled: false,
    currency: 'USD',
    subtitle: 'Alpaca pura diseño exclusivo cuello cuadrado, confort y estilo atemporal.',
    shortDescription:
      'Alpaca pura con diseño exclusivo de cuello cuadrado, mangas ranglán y puños con pretina doblada. Tejida manualmente en 100% Baby Alpaca.',
    description:
      'Esta chompa de diseño moderno presenta un atractivo cuello cuadrado y mangas ranglán que estilizan la silueta, ofreciendo un ajuste cómodo y sofisticado. Tejida manualmente. Sus puños con pretina doblada aportan un acabado delicado. Su textura suave, ligereza y calidez natural la convierten en una prenda ideal para lucir elegante y sentirte cómoda y/o cómodo en cualquier ocasión.',
    fullDescription: [
      'Esta chompa de diseño moderno presenta un atractivo cuello cuadrado y mangas ranglán que estilizan la silueta, ofreciendo un ajuste cómodo y sofisticado. Tejida manualmente.',
      'Sus puños con pretina doblada aportan un acabado delicado. Su textura suave, ligereza y calidez natural la convierten en una prenda ideal para lucir elegante y sentirte cómoda y/o cómodo en cualquier ocasión.',
      'Una expresión de lujo natural, creada para vestir con comodidad, distinción y autenticidad.',
    ],
    images: [
      '/images/products/chompa-mod-milano/01-principal.webp',
      '/images/products/chompa-mod-milano/02-lateral.webp',
      '/images/products/chompa-mod-milano/03-completo.webp',
      '/images/products/chompa-mod-milano/04-pose.webp',
      '/images/products/chompa-mod-milano/05-detalle-cuello.webp',
      '/images/products/chompa-mod-milano/06-detalle-tejido.webp',
    ],
    gallery: [
      {
        src: '/images/products/chompa-mod-milano/01-principal.webp',
        alt: 'Chompa Mod Milano en 100% Baby Alpaca color beige — vista frontal',
        width: 871,
        height: 1600,
      },
      {
        src: '/images/products/chompa-mod-milano/02-lateral.webp',
        alt: 'Chompa Mod Milano — vista lateral mostrando manga ranglán',
        width: 797,
        height: 1600,
      },
      {
        src: '/images/products/chompa-mod-milano/03-completo.webp',
        alt: 'Chompa Mod Milano — vista completa frontal',
        width: 808,
        height: 1600,
      },
      {
        src: '/images/products/chompa-mod-milano/04-pose.webp',
        alt: 'Chompa Mod Milano — caída natural y ajuste cómodo',
        width: 1067,
        height: 1600,
      },
      {
        src: '/images/products/chompa-mod-milano/05-detalle-cuello.webp',
        alt: 'Chompa Mod Milano — detalle del cuello cuadrado y hombros',
        width: 1067,
        height: 1600,
      },
      {
        src: '/images/products/chompa-mod-milano/06-detalle-tejido.webp',
        alt: 'Chompa Mod Milano — detalle de puños con pretina doblada y textura Baby Alpaca',
        width: 1067,
        height: 1600,
      },
    ],
    colors: ['#D8C7B0', '#8B1A1A', '#B68652'],
    colorOptions: [
      { name: 'Beige', hex: '#D8C7B0' },
      { name: 'Rojo', hex: '#8B1A1A' },
      { name: 'Camel', hex: '#B68652' },
    ],
    sizes: ['M', 'L', 'XL'],
    stock: {},
    material: '100% Baby Alpaca',
    composition:
      'Fibra 100% Baby Alpaca seleccionada mediante el proceso de categorización.',
    weave: 'Tejido a mano con puños de pretina doblada',
    weight: 550,
    origin: 'Hecho en Perú',
    craftsmanship: 'Tejida manualmente en los Andes del Perú.',
    features: [
      '100% Baby Alpaca seleccionada mediante categorización.',
      'Hecho a mano en Perú.',
      'Cuello cuadrado exclusivo y mangas ranglán que estilizan la silueta.',
      'Puños con pretina doblada de acabado delicado.',
      'Sensación al tacto suave, característica de la fina fibra de alpaca de los Andes.',
      'Fresca, ligera y de confort agradable para cualquier ocasión.',
    ],
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    shippingInfo: OFFICIAL_SHIPPING_INFO,
    returnPolicy: OFFICIAL_RETURN_POLICY,
    availabilityText: 'Disponible',
    tag: 'Destacado',
    featured: true,
    active: true,
    createdAt: '2026-01-01',
  },
  {
    id: 'ruana-mod-luna',
    slug: 'ruana-mod-luna',
    sku: 'A468',
    brand: 'Aramayus Art',
    name: 'Ruana Mod Luna',
    model: 'ruana-mod-luna',
    category: 'Ruanas',
    price: 145,
    originalPrice: null,
    discountEnabled: false,
    currency: 'USD',
    subtitle: 'Ruana en punto jacquard colores clásicos en mezcla de alpaca 50%, 45% acrílico y 5% algodón.',
    shortDescription:
      'Capa o ruana en punto jacquard inspirada en las flores, de caída suave, cálida y elegante.',
    description:
      'Capa o Ruana inspirada en las flores en colores combinados de dos tonos (stock en blanco/negro y rojo/negro; otros colores bajo pedido). Su diseño original con motivos naturales y su mezcla de fibras provocan una caída suave y cálida que luce elegante al caminar.',
    fullDescription: [
      'Ruana en punto jacquard de colores clásicos elaborada en mezcla de 50% alpaca, 45% acrílico y 5% algodón.',
      'Inspirada en las flores, combina tonos en contraste (negro/blanco y rojo/negro en stock, con otras combinaciones disponibles bajo pedido) creando un diseño original con motivos naturales.',
      'Su composición ofrece una caída suave, ligereza y calidez agradable que aporta elegancia en cada paso.',
    ],
    images: [
      '/images/products/ruana-mod-luna/01-principal.webp',
      '/images/products/ruana-mod-luna/02-perfil.webp',
      '/images/products/ruana-mod-luna/03-maniqui-frente.webp',
      '/images/products/ruana-mod-luna/04-maniqui-lateral.webp',
      '/images/products/ruana-mod-luna/05-maniqui-espalda.webp',
    ],
    gallery: [
      {
        src: '/images/products/ruana-mod-luna/01-principal.webp',
        alt: 'Ruana Mod Luna en punto jacquard blanco y negro — vista frontal con modelo',
        width: 1024,
        height: 1536,
      },
      {
        src: '/images/products/ruana-mod-luna/02-perfil.webp',
        alt: 'Ruana Mod Luna inspirada en flores — vista de perfil',
        width: 1024,
        height: 1536,
      },
      {
        src: '/images/products/ruana-mod-luna/03-maniqui-frente.webp',
        alt: 'Ruana Mod Luna — vista frontal en maniquí mostrando motivos florales',
        width: 979,
        height: 1600,
      },
      {
        src: '/images/products/ruana-mod-luna/04-maniqui-lateral.webp',
        alt: 'Ruana Mod Luna — vista lateral de caída y textura jacquard',
        width: 1067,
        height: 1600,
      },
      {
        src: '/images/products/ruana-mod-luna/05-maniqui-espalda.webp',
        alt: 'Ruana Mod Luna — vista posterior en maniquí',
        width: 1067,
        height: 1600,
      },
    ],
    colors: ['#1A0A00', '#8B1A1A'],
    colorOptions: [
      {
        name: 'Negro / Blanco',
        hex: '#1A0A00',
        swatches: ['#1A0A00', '#F5F0E8'],
      },
      {
        name: 'Rojo / Negro',
        hex: '#8B1A1A',
        swatches: ['#8B1A1A', '#1A0A00'],
        note: 'Otras combinaciones disponibles bajo pedido',
      },
    ],
    sizes: ['Estándar'],
    stock: {},
    material: 'Mezcla Alpaca (50%)',
    composition: '50% Alpaca, 45% Acrílico, 5% Algodón.',
    weave: 'Punto jacquard',
    weight: 550,
    origin: 'Hecho en Perú',
    craftsmanship: 'Tejido en punto jacquard con motivos florales en Perú.',
    culturalMeaning: 'Diseño original inspirado en motivos florales naturales.',
    features: [
      'Composición: 50% alpaca, 45% acrílico, 5% algodón.',
      'Tejido en punto jacquard con motivos florales.',
      'Sensación al tacto suave, propia de la fina fibra de alpaca de los Andes.',
      'Caída suave, fresca y ligera para cualquier ocasión.',
      'Confort agradable.',
      'Hecho en Perú.',
    ],
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    shippingInfo: OFFICIAL_SHIPPING_INFO,
    returnPolicy: OFFICIAL_RETURN_POLICY,
    availabilityText: 'Disponible (otros colores bajo pedido)',
    tag: 'Nuevo',
    featured: true,
    active: true,
    createdAt: '2026-01-02',
  },
  {
    id: 'ruana-mod-tocapu',
    slug: 'ruana-mod-tocapu',
    sku: 'A246',
    brand: 'Aramayus Art',
    name: 'Ruana Mod Tocapu',
    model: 'ruana-mod-tocapu',
    category: 'Ruanas',
    price: 160,
    originalPrice: null,
    discountEnabled: false,
    currency: 'USD',
    subtitle: 'Ruana en punto jacquard colores clásicos en 100% Baby Alpaca.',
    shortDescription:
      'Inspirada en las líneas geométricas de los tocapus y la vestimenta de la Mama Qoya. Tejida en 100% Baby Alpaca en amarillo, marrón y rojo.',
    description:
      'Una propuesta de vestir de líneas estilizadas y modernas adaptada a un estilo de vida libre y relajado. Inspirada en la vestimenta de la Mama Qoya, donde cada tejido era arquitectura textil cargada de identidad. Protagonizada por los tocapus —motivos geométricos policromos— en tonos amarillo, marrón y rojo.',
    fullDescription: [
      'Una propuesta de vestir de líneas estilizadas y modernas, adaptada al lifestyle de una mujer moderna, relajada y libre.',
      'Inspirada en la vestimenta de la Mama Qoya: no era solo belleza, adorno o estética, era también arquitectura textil.',
      'Prenda protagonista tejida en punto jacquard 100% Baby Alpaca en 3 colores combinados (amarillo, marrón y rojo), destacando los tocapus: motivos geométricos policromos de la tradición andina.',
    ],
    images: [
      '/images/products/ruana-mod-tocapu/01-principal.webp',
      '/images/products/ruana-mod-tocapu/02-espalda-modelo.webp',
      '/images/products/ruana-mod-tocapu/03-modelo-frente.webp',
      '/images/products/ruana-mod-tocapu/04-maniqui-frente.webp',
      '/images/products/ruana-mod-tocapu/05-maniqui-espalda.webp',
    ],
    gallery: [
      {
        src: '/images/products/ruana-mod-tocapu/01-principal.webp',
        alt: 'Ruana Mod Tocapu 100% Baby Alpaca en amarillo, marrón y rojo — vista frontal',
        width: 1024,
        height: 1536,
      },
      {
        src: '/images/products/ruana-mod-tocapu/02-espalda-modelo.webp',
        alt: 'Ruana Mod Tocapu — vista posterior mostrando arquitectura textil geométrica',
        width: 1024,
        height: 1536,
      },
      {
        src: '/images/products/ruana-mod-tocapu/03-modelo-frente.webp',
        alt: 'Ruana Mod Tocapu — vista frontal estilizada',
        width: 1024,
        height: 1536,
      },
      {
        src: '/images/products/ruana-mod-tocapu/04-maniqui-frente.webp',
        alt: 'Ruana Mod Tocapu — vista frontal en estudio sobre maniquí',
        width: 1067,
        height: 1600,
      },
      {
        src: '/images/products/ruana-mod-tocapu/05-maniqui-espalda.webp',
        alt: 'Ruana Mod Tocapu — vista posterior en estudio sobre maniquí',
        width: 1067,
        height: 1600,
      },
    ],
    colors: ['#D4A017'],
    colorOptions: [
      {
        name: 'Amarillo, Marrón y Rojo',
        hex: '#D4A017',
        swatches: ['#D4A017', '#6B3E26', '#8B1A1A'],
        note: 'Combinación de 3 colores clásicos',
      },
    ],
    sizes: ['Estándar'],
    stock: {},
    material: '100% Baby Alpaca',
    composition: '100% Baby Alpaca.',
    weave: 'Punto jacquard',
    weight: 500,
    origin: 'Hecho en Perú',
    craftsmanship: 'Tejido en punto jacquard en 100% Baby Alpaca con borlas artesanales.',
    culturalMeaning:
      'Inspirada en la vestimenta de la Mama Qoya y en los tocapus, motivos geométricos policromos que representan arquitectura textil andina.',
    features: [
      '100% Baby Alpaca.',
      'Tejido en punto jacquard con motivos geométricos tocapus.',
      'Combinación de 3 colores: amarillo, marrón y rojo.',
      'Sensación al tacto suave, propia de la fina fibra de alpaca de los Andes.',
      'Fresca, ligera y de confort agradable para cualquier ocasión.',
      'Hecho en Perú.',
    ],
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    shippingInfo: OFFICIAL_SHIPPING_INFO,
    returnPolicy: OFFICIAL_RETURN_POLICY,
    availabilityText: 'Disponible',
    tag: 'Destacado',
    featured: true,
    active: true,
    createdAt: '2026-01-03',
  },
  {
    id: 'ruana-mod-tocapu-tierra',
    slug: 'ruana-mod-tocapu-tierra',
    sku: 'A024',
    brand: 'Aramayus Art',
    name: 'Ruana Mod Tocapu Tierra',
    model: 'ruana-mod-tocapu-tierra',
    category: 'Ruanas',
    price: 160,
    originalPrice: null,
    discountEnabled: false,
    currency: 'USD',
    subtitle: 'Ruana en punto jacquard en tonos tierra, 100% Baby Alpaca.',
    shortDescription:
      'Inspirada en las líneas geométricas de los tocapus en tonos tierra (camel, ladrillo, beige y verde), transmitiendo conexión con la Pachamama.',
    description:
      'Una propuesta de vestir de líneas estilizadas y modernas adaptada al lifestyle de una mujer moderna, relajada y libre. Inspirada en la vestimenta de la Mama Qoya y la arquitectura textil de los tocapus. Esta capa en tonos tierra (camel, ladrillo, beige y verde) transmite una profunda conexión con la Pachamama.',
    fullDescription: [
      'Una propuesta de vestir de líneas estilizadas y modernas, adaptada al lifestyle de una mujer moderna, relajada y libre.',
      'Inspirada en la vestimenta de la Mama Qoya: no era solo belleza, adorno o estética, era también arquitectura textil.',
      'Tu capa en tonos tierra (4 colores combinados: camel, ladrillo, beige y verde), una prenda protagonista con motivos geométricos policromos (tocapus) que transmite una conexión con la Pachamama.',
    ],
    images: [
      '/images/products/ruana-mod-tocapu-tierra/01-principal.webp',
      '/images/products/ruana-mod-tocapu-tierra/02-maniqui-frente.webp',
      '/images/products/ruana-mod-tocapu-tierra/03-maniqui-espalda.webp',
      '/images/products/ruana-mod-tocapu-tierra/04-espalda-extendida.webp',
    ],
    gallery: [
      {
        src: '/images/products/ruana-mod-tocapu-tierra/01-principal.webp',
        alt: 'Ruana Mod Tocapu Tierra 100% Baby Alpaca — estilo urbano en tonos tierra',
        width: 1024,
        height: 1536,
      },
      {
        src: '/images/products/ruana-mod-tocapu-tierra/02-maniqui-frente.webp',
        alt: 'Ruana Mod Tocapu Tierra — vista frontal en estudio (camel, ladrillo, beige y verde)',
        width: 1067,
        height: 1600,
      },
      {
        src: '/images/products/ruana-mod-tocapu-tierra/03-maniqui-espalda.webp',
        alt: 'Ruana Mod Tocapu Tierra — vista posterior sobre maniquí',
        width: 1067,
        height: 1600,
      },
      {
        src: '/images/products/ruana-mod-tocapu-tierra/04-espalda-extendida.webp',
        alt: 'Ruana Mod Tocapu Tierra — detalle extendido de grecas geométricas tocapu',
        width: 1477,
        height: 1600,
      },
    ],
    colors: ['#B68652'],
    colorOptions: [
      {
        name: 'Camel, Ladrillo, Beige y Verde',
        hex: '#B68652',
        swatches: ['#B68652', '#B55239', '#D8C7B0', '#2D5A3D'],
        note: 'Combinación de 4 colores en tonos tierra',
      },
    ],
    sizes: ['Estándar'],
    stock: {},
    material: '100% Baby Alpaca',
    composition: '100% Baby Alpaca.',
    weave: 'Punto jacquard',
    weight: 630,
    origin: 'Hecho en Perú',
    craftsmanship: 'Tejido en punto jacquard en 100% Baby Alpaca con borlas artesanales.',
    culturalMeaning:
      'Inspirada en la vestimenta de la Mama Qoya y en los tocapus en tonos tierra, evocando la conexión con la Pachamama.',
    features: [
      '100% Baby Alpaca.',
      'Tejido en punto jacquard de 630 g con motivos geométricos tocapus.',
      'Paleta de 4 colores tierra: camel, ladrillo, beige y verde.',
      'Sensación al tacto suave, propia de la fina fibra de alpaca de los Andes.',
      'Fresca, ligera y de confort agradable para cualquier ocasión especial.',
      'Hecho en Perú.',
    ],
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    shippingInfo: OFFICIAL_SHIPPING_INFO,
    returnPolicy: OFFICIAL_RETURN_POLICY,
    availabilityText: 'Disponible',
    tag: 'Destacado',
    featured: true,
    active: true,
    createdAt: '2026-01-04',
  },
  {
    id: 'gorra-doble-cara',
    slug: 'gorra-doble-cara',
    sku: 'A680',
    brand: 'Aramayus Art',
    name: 'Gorra Doble Cara',
    model: 'gorra-doble-cara',
    category: 'Accesorios',
    price: 45,
    originalPrice: null,
    discountEnabled: false,
    currency: 'USD',
    subtitle: 'Gorras 100% Baby Alpaca — tejido en punto trenzas y basta acanalada.',
    shortDescription:
      'Accesorio tejido en 100% Baby Alpaca con punto trenzas y basta en punto acanalado (Rib), disponible en combinaciones bicolor. Ideal para invierno.',
    description:
      'Accesorio superior tejido en 100% Baby Alpaca de los Andes con punto trenzas y basta en punto acanalado (Rib). Destaca por sus combinaciones bicolor y texturas cálidas que transmiten comodidad, abrigo y estilo. Ideal para la campaña de invierno.',
    fullDescription: [
      'Accesorio superior tejido en punto trenzas con basta en punto acanalado o Rib, elaborado con materia prima 100% Baby Alpaca de los Andes.',
      'Destacan sus combinaciones de dos colores y sus texturas suaves y abrigadoras, ideales para la campaña de invierno.',
      'Ligera (80 g), cómoda y suave al tacto para brindar abrigo natural en cualquier ocasión.',
    ],
    images: [
      '/images/products/gorra-doble-cara/01-principal.webp',
      '/images/products/gorra-doble-cara/02-turquesa-azul.webp',
      '/images/products/gorra-doble-cara/03-marron-beige.webp',
      '/images/products/gorra-doble-cara/04-rosa-guinda.webp',
      '/images/products/gorra-doble-cara/05-gris-negro.webp',
    ],
    gallery: [
      {
        src: '/images/products/gorra-doble-cara/01-principal.webp',
        alt: 'Gorra Doble Cara 100% Baby Alpaca — campaña de invierno en familia',
        width: 1199,
        height: 1312,
      },
      {
        src: '/images/products/gorra-doble-cara/02-turquesa-azul.webp',
        alt: 'Gorra Doble Cara punto trenzas — combinación Turquesa y Azul Marino',
        width: 1283,
        height: 1600,
      },
      {
        src: '/images/products/gorra-doble-cara/03-marron-beige.webp',
        alt: 'Gorra Doble Cara punto trenzas — combinación Marrón y Beige',
        width: 1023,
        height: 1600,
      },
      {
        src: '/images/products/gorra-doble-cara/04-rosa-guinda.webp',
        alt: 'Gorra Doble Cara punto trenzas — combinación Rosa y Guinda',
        width: 1178,
        height: 1600,
      },
      {
        src: '/images/products/gorra-doble-cara/05-gris-negro.webp',
        alt: 'Gorra Doble Cara punto trenzas — combinación Gris y Negro',
        width: 1177,
        height: 1600,
      },
    ],
    colors: ['#3B8EA5', '#7B6251', '#C7A3AE', '#9EA3A8'],
    colorOptions: [
      {
        name: 'Turquesa / Azul',
        hex: '#3B8EA5',
        swatches: ['#3B8EA5', '#1D4E6F'],
      },
      {
        name: 'Marrón / Beige',
        hex: '#7B6251',
        swatches: ['#7B6251', '#D6C4B0'],
      },
      {
        name: 'Rosa / Guinda',
        hex: '#C7A3AE',
        swatches: ['#C7A3AE', '#5C1A26'],
      },
      {
        name: 'Gris / Negro',
        hex: '#9EA3A8',
        swatches: ['#BFC2C6', '#1C1C1E'],
      },
    ],
    sizes: ['Estándar'],
    stock: {},
    material: '100% Baby Alpaca',
    composition: '100% Baby Alpaca de los Andes.',
    weave: 'Punto trenzas con basta en punto acanalado (Rib)',
    weight: 80,
    origin: 'Hecho en Perú',
    craftsmanship: 'Tejido en punto trenzas y rib en 100% Baby Alpaca peruana.',
    culturalMeaning: 'Inspirado en las líneas geométricas y texturas andinas de abrigo.',
    features: [
      'Materia prima 100% Baby Alpaca de los Andes.',
      'Tejido en punto trenzas con basta en punto acanalado (Rib).',
      'Combinaciones de 2 colores.',
      'Sensación al tacto suave, fresca y ligera (80 g).',
      'Ideal para campaña de invierno.',
      'Hecho en Perú.',
    ],
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    shippingInfo: OFFICIAL_SHIPPING_INFO,
    returnPolicy: OFFICIAL_RETURN_POLICY,
    availabilityText: 'Disponible en combinaciones bicolor',
    tag: 'Nuevo',
    featured: true,
    active: true,
    createdAt: '2026-01-05',
  },
]

/**
 * Referencia editable de promociones comerciales activas en las 5 prendas oficiales.
 * Cada prenda conserva intacto su precio actual vigente (`price`) y permite activar/desactivar
 * individualmente su promoción mediante `discountEnabled` y editar `originalPrice`.
 */
export const PROPOSED_PRODUCT_PROMOTIONS: Record<
  string,
  { proposedOriginalPrice: number; currency: 'USD' | 'PEN'; note: string }
> = {
  'chompa-mod-milano': {
    proposedOriginalPrice: 200,
    currency: 'USD',
    note: 'Precio anterior estimado activo (-20% automático sobre US$ 160.00)',
  },
  'ruana-mod-luna': {
    proposedOriginalPrice: 170,
    currency: 'USD',
    note: 'Precio anterior estimado activo (-15% automático sobre US$ 145.00)',
  },
  'ruana-mod-tocapu': {
    proposedOriginalPrice: 190,
    currency: 'USD',
    note: 'Precio anterior estimado activo (-16% automático sobre US$ 160.00)',
  },
  'ruana-mod-tocapu-tierra': {
    proposedOriginalPrice: 195,
    currency: 'USD',
    note: 'Precio anterior estimado activo (-18% automático sobre US$ 160.00)',
  },
  'gorra-doble-cara': {
    proposedOriginalPrice: 55,
    currency: 'USD',
    note: 'Precio anterior estimado activo (-18% automático sobre US$ 45.00)',
  },
}

export const OFFICIAL_PRODUCT_IDS = new Set(PRODUCTS.map((p) => p.id))

export function formatPrice(price: number, currency: 'USD' | 'PEN' = 'USD'): string {
  return formatCurrency(price, currency)
}

export function getRelatedProducts(currentProductId: string): Product[] {
  return PRODUCTS.filter((p) => p.id !== currentProductId)
}

export function getColorLabel(product: Product | undefined, hex: string): string {
  if (product?.colorOptions?.length) {
    const match = product.colorOptions.find(
      (c) => c.hex.toLowerCase() === hex.toLowerCase() || c.name.toLowerCase() === hex.toLowerCase(),
    )
    if (match) return match.name
  }
  const fallbackMap: Record<string, string> = {
    '#D8C7B0': 'Beige',
    '#8B1A1A': 'Rojo',
    '#B68652': 'Camel',
    '#1A0A00': 'Negro / Blanco',
    '#D4A017': 'Amarillo, Marrón y Rojo',
    '#3B8EA5': 'Turquesa / Azul',
    '#7B6251': 'Marrón / Beige',
    '#C7A3AE': 'Rosa / Guinda',
    '#9EA3A8': 'Gris / Negro',
  }
  return fallbackMap[hex] || fallbackMap[hex.toUpperCase()] || hex
}

export const CATALOG_CATEGORIES = Array.from(new Set(PRODUCTS.map((p) => p.category)))
export const CATALOG_MATERIALS = Array.from(new Set(PRODUCTS.map((p) => p.material)))
export const CATALOG_SIZES = Array.from(new Set(PRODUCTS.flatMap((p) => p.sizes)))
export const CATALOG_COLORS = Array.from(
  new Map(
    PRODUCTS.flatMap((p) => p.colorOptions ?? []).map((c) => [c.name, c]),
  ).values(),
)
export const CATALOG_PRICE_BOUNDS = {
  min: Math.min(...PRODUCTS.map((p) => p.price)),
  max: Math.max(...PRODUCTS.map((p) => p.price)),
}
