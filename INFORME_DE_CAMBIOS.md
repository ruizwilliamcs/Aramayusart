# INFORME DE CAMBIOS — REDISEÑO Y OPTIMIZACIÓN WEB DE ARAMAYUS ART

Fecha de ejecución: 11 de diciembre de 2026  
Repositorio intervenido: `Aramayus-oficial` (`frontend/` Next.js 14 + Tailwind CSS + TypeScript, `backend/` Node.js + Express + Knex)

---

## 1. Diagnóstico inicial del proyecto

Antes de modificar archivos, se auditó la estructura completa del proyecto (`frontend/`, `backend/`, `database/`, `prisma/`, `prendas de muestra/` e `informacionart.docx`). Se identificaron los siguientes hallazgos críticos:

- **Arquitectura tecnológica existente (conservada)**:
  - Frontend: Next.js `14.2.0` (App Router), React `18.3.0`, Tailwind CSS `3.4.0`, TypeScript `5.4.0`, Zustand `4.5.0`, TanStack Query `5.0.0`, Lucide React `0.400.0`, Vitest `5.0.0`.
  - Backend: Node.js + Express `4.19.0`, Knex `3.3.0`, PostgreSQL (`pg`), Sharp `0.35.5`, JWT, Multer.
- **Problemas detectados en el catálogo y datos**:
  - Se mostraban productos antiguos / ficticios (`Chompa Andina Wari`, `Chompa Beige`, `Chompa Roja`, `Poncho Tawantinsuyu`, `Guante Tejido Andino`, `Bolso Tejido Qero`, `Vestido Andino Silk`, `Milano`) y categorías sin respaldo real (`Camisas`, `Faldas`, `Vestidos`).
  - `useCatalogQueries.ts` mezclaba resultados de base de datos heredados con un arreglo local desactualizado.
  - Los 5 productos oficiales de `prendas de muestra/` y sus 25 fotografías no estaban integrados en la tienda.
- **Problemas de imágenes y rendimiento**:
  - Las 25 fotografías originales en `prendas de muestra/` pesaban entre `2.2 MB` y `17.4 MB` cada una (más de `210 MB` en bruto) y las fotografías DSLR `.JPG.jpeg` tenían orientación EXIF `6` y `8` (rotadas 90°/270°).
  - `frontend/public/images/` contenía 56 archivos rasterizados heredados sin convertir a WebP (incluyendo secuencias PNG de hasta 2 MB por fotograma) y `frontend/src` contenía referencias rotas a archivos inexistentes (`/images/nosotros-hero.jpeg`, `/images/team/lucia.jpeg`, `/images/team/rosa.jpeg`, `/images/team/marco.jpeg`, `/images/lookbook-verano.jpeg`, `/images/tejidos/*`, etc.).
  - `backend/src/data/settings.json` almacenaba una URL temporal rota (`blob:http://localhost:3000/...`).
  - `frontend/` no tenía `sharp` instalado, provocando que `/_next/image` procesara imágenes con WASM lento (~3–5 segundos en primera carga).
  - No existía `icon.svg`/`favicon.ico`, generando respuestas `404` en el navegador.
- **Problemas estructurales, UI/UX y HTML5**:
  - `Navbar.tsx` no tenía encabezado inteligente (ocultar al bajar / reaparecer al subir), carecía de buscador funcional y no existía un componente `Sidebar` reutilizable.
  - `checkout/page.tsx` contenía una etiqueta `<form>` anidada dentro de otra `<form>` (HTML5 inválido).
  - `nosotros/page.tsx` contenía historia ficticia contradictoria con `informacionart.docx`.
  - El Probador Virtual (`/probador` y `/modelo-360`) estaba expuesto en navegación, tarjetas de inicio, PDP y pie de página.
  - Faltaban `sitemap.ts`, `robots.ts`, `Breadcrumbs` con `BreadcrumbList`, `Product` Schema.org y `Organization` Schema.org.

---

## 2. Cambios realizados en el diseño

Se realizó un rediseño integral preservando intacta la identidad visual de **Aramayus Art** (paleta `#1A0A00` negro obsidiana, `#C8860A` dorado inca, `#8B1A1A` rojo wiphala, `#2D5A3D` verde coca, `#7B5EA7` morado textil, `#F5F0E8` crema lana y `#F0EBE0` cálido medio; tipografías `Playfair Display` + `Inter` y logotipo original):

- **Jerarquía editorial y espaciado**: contenedores fluidos `.container-aramayus` (`max-width: min(94vw, 1536px)`) y `.container-editorial`, tipografía fluida con `clamp()` (`.heading-hero`, `.heading-section`), bordes suaves y sombras sutiles.
- **Tarjetas comerciales estilo e-commerce moderno**: proporción uniforme `3:4`, fotografía principal + transición suave a fotografía secundaria al pasar el cursor, contador de fotografías, badge de fibra (`100% Baby Alpaca`), muestras de color reales (incluyendo muestras bicolor y multicolor en gradiente diagonal), código SKU, precio real en `US$`, disponibilidad, botón funcional de favoritos y acceso directo al detalle o carrito.
- **Página individual de producto (PDP)**: distribución de dos columnas en escritorio (galería interactiva a la izquierda e información comercial sticky a la derecha) y galería primero en móviles, con zoom interactivo al pasar el cursor, visor ampliado Lightbox con teclado/táctil, tabla de especificaciones técnicas y acordeones desplegables.
- **Página "Nosotros" editorial**: hero fotográfico con manos artesanas, bloques narrativos con las fotografías oficiales extraídas de `informacionart.docx`, tarjetas de Misión y Visión, sección oscura dedicada a Filosofía Ambiental con fotografía de glaciares altoandinos y grilla de los 5 valores fundamentales.

---

## 3. Cambios estructurales

- **Arquitectura HTML5 semántica**:
  - `<header>` inteligente en `Header.tsx` (envuelto junto a `<a class="skip-link">`).
  - `<nav>` con `aria-label` diferenciado para navegación principal, menú lateral y migas de pan (`Breadcrumbs`).
  - `<main id="main-content">` en `ConditionalShell.tsx`.
  - `<section>` temáticas con encabezados enlazados vía `aria-labelledby`.
  - `<article>` para cada tarjeta de producto, fichas de valores, testimonios y páginas individuales.
  - `<aside>` semántico reutilizable (`Aside.tsx`) para los filtros del catálogo (sticky en escritorio y drawer accesible en móvil/tablet) y resumen del carrito/checkout.
  - `<footer>` natural al final del flujo documental (`Footer.tsx`) con acordeones interactivos en móvil.
- **Fuente única de verdad**:
  - `frontend/src/data/products.ts` centraliza de forma exclusiva los 5 productos oficiales.
  - `frontend/src/data/nosotros.ts` centraliza el contenido oficial de `informacionart.docx`.
  - `frontend/src/config/features.ts` centraliza `ENABLE_VIRTUAL_TRY_ON = false`.
- **Generación estática / SSG**:
  - Las 5 páginas individuales `/producto/[id]` se prerenderizan en build (`generateStaticParams` + `generateMetadata` + Schema.org `Product`).

---

## 4. Componentes creados y modificados

### Componentes y módulos creados

- `frontend/src/config/features.ts` — Feature Flag centralizado `ENABLE_VIRTUAL_TRY_ON`.
- `frontend/src/data/nosotros.ts` — Contenido oficial estructurado desde `informacionart.docx`.
- `frontend/src/store/wishlistStore.ts` — Store persistente de favoritos (`aramayus-wishlist`).
- `frontend/src/lib/webpImageLoader.ts` — Cargador personalizado de imágenes WebP multi-resolución (`-480w.webp`, `-960w.webp`, full `.webp`).
- `frontend/src/components/layout/Header.tsx` — Encabezado inteligente con buscador instantáneo sobre los 5 productos, favoritos, cuenta y carrito.
- `frontend/src/components/layout/Sidebar.tsx` — Barra lateral moderna reutilizable (modo drawer y modo colapsable desktop, cierre con Escape y clic externo).
- `frontend/src/components/layout/Aside.tsx` — Panel lateral semántico `<aside>` adaptable (sticky en desktop, panel desplegable en móvil/tablet).
- `frontend/src/components/catalog/ProductFilters.tsx` — Filtros reales del catálogo (categoría, talla, material, colores, precio máximo y favoritos).
- `frontend/src/components/product/ProductGallery.tsx` — Galería con miniaturas lazy, zoom interactivo, Lightbox fullscreen, navegación táctil y por teclado.
- `frontend/src/components/product/ProductDetails.tsx` — Vista comercial completa de cada prenda con guía de tallas, especificaciones, cuidados, política de devoluciones y las otras 4 prendas relacionadas.
- `frontend/src/components/home/BrandStoryPreview.tsx` — Banda editorial de historia cusqueña en la página de inicio.
- `frontend/src/components/shared/Breadcrumbs.tsx` — Migas de pan accesibles con `BreadcrumbList` Schema.org.
- `frontend/src/components/shared/SkeletonLoader.tsx` — Esqueletos reutilizables (`ProductCardSkeleton`, `ProductGridSkeleton`, `ProductDetailSkeleton`).
- `frontend/src/components/probador/ProbadorClient.tsx` — Wrapper cliente aislado del Probador Virtual (no se carga mientras el flag esté desactivado).
- `frontend/src/app/sitemap.ts` — Sitemap XML dinámico (solo rutas públicas activas y 5 productos oficiales).
- `frontend/src/app/robots.ts` — Reglas `robots.txt` excluyendo `/probador`, `/modelo-360` y rutas privadas.
- `frontend/src/app/not-found.tsx` — Página 404 con identidad visual Aramayus Art.
- `frontend/src/app/icon.svg` — Ícono vectorial SVG de marca (elimina error 404 de favicon).
- `frontend/src/__tests__/flows/catalog.official.test.ts` — Suite Vitest de integridad del catálogo oficial, WebP, `Nosotros` y feature flag.

### Componentes y páginas modificados

- `frontend/tailwind.config.ts` y `frontend/src/styles/globals.css`
- `frontend/next.config.js`
- `frontend/src/types/product.ts`
- `frontend/src/data/products.ts`
- `frontend/src/constants/index.ts` y `frontend/src/constants/megamenu.ts`
- `frontend/src/hooks/useCatalogQueries.ts`
- `frontend/src/lib/productLookup.ts` y `frontend/src/lib/productLookup.test.ts`
- `frontend/src/components/layout/ConditionalShell.tsx`, `Navbar.tsx`, `Footer.tsx`
- `frontend/src/components/shared/ProductCard.tsx`
- `frontend/src/components/catalog/CatalogHeader.tsx`, `ProductGrid.tsx`
- `frontend/src/components/home/PromoBanner.tsx`, `HeroBanner.tsx`, `FeaturedProducts.tsx`, `CategoriesGrid.tsx`, `VirtualTryOnBanner.tsx`, `Testimonials.tsx`, `NewsletterBanner.tsx`
- `frontend/src/components/cart/CartItems.tsx`, `CartSummary.tsx`
- `frontend/src/components/probador/VirtualFittingRoom.tsx`
- `frontend/src/app/layout.tsx`, `providers.tsx`, `page.tsx`, `catalogo/page.tsx`, `producto/[id]/page.tsx`, `nosotros/page.tsx`, `probador/page.tsx`, `modelo-360/page.tsx`, `carrito/page.tsx`, `checkout/page.tsx`, `contacto/page.tsx`, `admin/nosotros/page.tsx`
- `backend/src/data/settings.json`, `backend/src/controllers/settingsController.ts`, `backend/src/config/database.ts`

---

## 5. Archivos modificados (resumen por área)

- **Configuración y estilos**: `frontend/next.config.js`, `frontend/tailwind.config.ts`, `frontend/src/styles/globals.css`, `frontend/src/config/features.ts`.
- **Datos, tipos, hooks y stores**: `frontend/src/types/product.ts`, `frontend/src/data/products.ts`, `frontend/src/data/nosotros.ts`, `frontend/src/constants/index.ts`, `frontend/src/constants/megamenu.ts`, `frontend/src/hooks/useCatalogQueries.ts`, `frontend/src/lib/productLookup.ts`, `frontend/src/lib/webpImageLoader.ts`, `frontend/src/store/wishlistStore.ts`.
- **Rutas App Router**: `layout.tsx`, `providers.tsx`, `page.tsx`, `not-found.tsx`, `icon.svg`, `sitemap.ts`, `robots.ts`, `catalogo/page.tsx`, `producto/[id]/page.tsx`, `nosotros/page.tsx`, `probador/page.tsx`, `modelo-360/page.tsx`, `carrito/page.tsx`, `checkout/page.tsx`, `contacto/page.tsx`, `admin/nosotros/page.tsx`.
- **Componentes UI**: `Header.tsx`, `Navbar.tsx`, `Sidebar.tsx`, `Aside.tsx`, `Footer.tsx`, `ConditionalShell.tsx`, `ProductCard.tsx`, `Breadcrumbs.tsx`, `SkeletonLoader.tsx`, `CatalogHeader.tsx`, `ProductGrid.tsx`, `ProductFilters.tsx`, `ProductGallery.tsx`, `ProductDetails.tsx`, `PromoBanner.tsx`, `HeroBanner.tsx`, `FeaturedProducts.tsx`, `CategoriesGrid.tsx`, `BrandStoryPreview.tsx`, `VirtualTryOnBanner.tsx`, `Testimonials.tsx`, `NewsletterBanner.tsx`, `CartItems.tsx`, `CartSummary.tsx`, `ProbadorClient.tsx`, `VirtualFittingRoom.tsx`.
- **Backend y pruebas**: `backend/src/data/settings.json`, `backend/src/controllers/settingsController.ts`, `backend/src/config/database.ts`, `frontend/src/lib/productLookup.test.ts`, `frontend/src/__tests__/flows/catalog.official.test.ts`.

---

## 6. Archivos eliminados

Tras validar con Sharp que las 35 imágenes WebP principales y sus 70 variantes responsivas eran válidas y que todas las referencias en código habían sido actualizadas, se eliminaron **81 archivos rasterizados originales reemplazados o heredados** (liberando **257.11 MB**):

- **25 imágenes rasterizadas originales de `prendas de muestra/`** (reemplazadas por sus versiones WebP en `frontend/public/images/products/<slug>/`; **todos los 5 archivos `.docx` fueron conservados intactos**).
- **3 imágenes institucionales originales de `frontend/public/images/`**: `imagenart.jpg`, `ausangate.jpg` y el duplicado sin redimensionar `alpacas.webp` (reemplazados en `frontend/public/images/brand/`).
- **1 imagen del probador virtual**: `frontend/public/images/avatars/virtual_tryon_mockup.png` (reemplazada por `virtual_tryon_mockup.webp`).
- **52 imágenes rasterizadas de productos antiguos excluidos** en `frontend/public/images/products/`: `accesorios.jpeg`, `bolso1.jpeg`, `chompa-wari.jpeg`, `guante-tejido.jpeg`, `poncho.jpeg`, 19 archivos de `chompa beige/` (carpeta vacía eliminada), 24 archivos de `chompa roja/` (carpeta vacía eliminada), `chompa clark/clarck.jpg`, `Milano Azul/milano azul.jpeg`, `Milano Beige/chompa beige.jpeg` y `Milano Camel/milano.jpeg`.
- **Archivos conservados intactos**: `informacionart.docx`, los 5 `.docx` de `prendas de muestra/`, `Milano Camel/thumbnail.svg` (SVG), videos `.mp4` del módulo de probador/360° y archivos históricos de base de datos (`backend/src/data/aramayus.db`, `prisma/dev.db`).

---

## 7. Cantidad de imágenes convertidas a WebP

- **35 imágenes principales** convertidas realmente mediante **Sharp** (`rotate()` para corrección EXIF + WebP calidad 84, `effort: 5`, `smartSubsample: true`):
  - **25 fotografías** de los 5 productos oficiales (`frontend/public/images/products/<slug>/`).
  - **9 fotografías** institucionales y de marca (`frontend/public/images/brand/`, incluyendo las 6 imágenes embebidas oficiales extraídas de `informacionart.docx`).
  - **1 imagen** de mockup del probador virtual (`frontend/public/images/avatars/virtual_tryon_mockup.webp`).
- **70 variantes responsivas adicionales** generadas (`-480w.webp` y `-960w.webp` para cada una de las 35 imágenes) para `srcset` nativo sin costo de CPU en tiempo de ejecución.
- **Total de archivos WebP generados**: **105 archivos `.webp`** (35 maestras + 70 responsivas).

---

## 8. Tamaño de imágenes antes y después de la optimización

| Categoría                                                | Cantidad (maestras) | Peso original | Peso WebP (maestras) |      Ahorro |
| -------------------------------------------------------- | ------------------: | ------------: | -------------------: | ----------: |
| Chompa Mod Milano                                        |                   6 |      51.69 MB |              0.61 MB |      -98.8% |
| Ruana Mod Luna                                           |                   5 |      49.04 MB |              1.17 MB |      -97.6% |
| Ruana Mod Tocapu                                         |                   5 |      30.13 MB |              1.09 MB |      -96.4% |
| Ruana Mod Tocapu Tierra                                  |                   4 |      43.14 MB |              0.97 MB |      -97.8% |
| Gorra Doble Cara                                         |                   5 |      32.75 MB |              1.16 MB |      -96.5% |
| Marca / Institucional (`brand/` + `informacionart.docx`) |                   9 |      19.51 MB |              1.71 MB |      -91.2% |
| Probador mockup (`avatars/`)                             |                   1 |       1.65 MB |              0.07 MB |      -96.0% |
| **TOTAL MAESTRAS**                                       |              **35** | **227.93 MB** |          **6.77 MB** | **-97.03%** |

- Las 70 variantes responsivas (`-480w.webp` y `-960w.webp`) añaden únicamente **5.26 MB** en disco en total y permiten que cada dispositivo descargue únicamente la resolución que necesita.
- Además, la limpieza de imágenes rasterizadas heredadas liberó **257.11 MB** totales del repositorio.

---

## 9. Identificación de los cinco productos

El catálogo visible en toda la web (Inicio, Catálogo, Buscador, Categorías, Productos Relacionados, Sitemap y Páginas Individuales) muestra **única y exclusivamente** estas cinco prendas:

| #   | Producto                    | Slug / URL                          | Código SKU | Categoría  |     Precio |
| --- | --------------------------- | ----------------------------------- | ---------- | ---------- | ---------: |
| 1   | **Chompa Mod Milano**       | `/producto/chompa-mod-milano`       | `A648`     | Chompas    | US$ 160.00 |
| 2   | **Ruana Mod Luna**          | `/producto/ruana-mod-luna`          | `A468`     | Ruanas     | US$ 145.00 |
| 3   | **Ruana Mod Tocapu**        | `/producto/ruana-mod-tocapu`        | `A246`     | Ruanas     | US$ 160.00 |
| 4   | **Ruana Mod Tocapu Tierra** | `/producto/ruana-mod-tocapu-tierra` | `A024`     | Ruanas     | US$ 160.00 |
| 5   | **Gorra Doble Cara**        | `/producto/gorra-doble-cara`        | `A680`     | Accesorios |  US$ 45.00 |

---

## 10. Cantidad de fotografías asociadas a cada producto

| Producto                | Carpeta origen              | Fotografías asociadas | Fotografía principal                                         |
| ----------------------- | --------------------------- | --------------------: | ------------------------------------------------------------ |
| Chompa Mod Milano       | `CHOMPA MOD MILANO`         |                 **6** | `/images/products/chompa-mod-milano/01-principal.webp`       |
| Ruana Mod Luna          | `E COM RUANA MEZCLA`        |                 **5** | `/images/products/ruana-mod-luna/01-principal.webp`          |
| Ruana Mod Tocapu        | `E COM RUANA TOCAPU`        |                 **5** | `/images/products/ruana-mod-tocapu/01-principal.webp`        |
| Ruana Mod Tocapu Tierra | `E COM RUANA TOCAPU TIERRA` |                 **4** | `/images/products/ruana-mod-tocapu-tierra/01-principal.webp` |
| Gorra Doble Cara        | `GORRA DOBLE CARA COD A680` |                 **5** | `/images/products/gorra-doble-cara/01-principal.webp`        |
| **Total**               | **5 carpetas**              |    **25 fotografías** | —                                                            |

---

## 11. Información extraída de los documentos Word

Cada documento `.docx` fue analizado directamente desde su XML interno (`word/document.xml`) sin perder párrafos ni detalles:

1. **`Chompa Mod Milano.docx`**:
   - Nombre: Chompa Mod Milano · Código: `A648` · Precio: `$/160.00` (USD)
   - Composición: `100% Baby Alpaca` seleccionada mediante proceso de categorización · Peso: `550 g`
   - Colores: Beige (`Beish` en ficha), Rojo, Camel · Tallas: `M, L, XL`
   - Detalles: cuello cuadrado exclusivo, mangas ranglán, tejida manualmente, puños con pretina doblada, hecha en Perú.
2. **`E-COM RUANA MEZCLA.docx`**:
   - Nombre: Ruana Mod Luna · Código: `A468` · Precio: `$/145.00` (USD)
   - Composición: `50% Alpaca, 45% Acrílico, 5% Algodón` · Tejido: punto jacquard (`jaquar`) · Peso: `550 g`
   - Colores: Negro/Blanco, Rojo/Negro (otros bajo pedido) · Talla: `Estándar`
   - Inspiración: flores, caída suave y cálida.
3. **`E-COM RUANA TOCAPU 3.docx`**:
   - Nombre: Ruana Mod Tocapu · Código: `A246` · Precio: `$/160.00` (USD)
   - Composición: `100% Baby Alpaca` · Tejido: punto jacquard · Peso: `500 g`
   - Colores: 3 colores combinados (Amarillo, Marrón y Rojo) · Talla: `Estándar`
   - Significado cultural: inspirada en la vestimenta de la Mama Qoya y los tocapus (arquitectura textil con motivos geométricos policromos).
4. **`E-COM RUANA TOCAPU TIERRA.docx`**:
   - Nombre: Ruana Mod Tocapu Tierra · Código: `A024` · Precio: `$/160.00` (USD)
   - Composición: `100% Baby Alpaca` · Tejido: punto jacquard · Peso: `630 g`
   - Colores: 4 colores combinados en tonos tierra (Camel, Ladrillo, Beige y Verde) · Talla: `Estándar`
   - Significado cultural: inspirada en la Mama Qoya y en los tocapus en tonos tierra que evocan conexión con la Pachamama.
5. **`E-COM GORRA DOBLE CARA COD A680.docx`**:
   - Nombre: Gorra Doble Cara · Código: `A680` · Precio: `$/45.00` (USD)
   - Composición: `100% Baby Alpaca` de los Andes · Tejido: punto trenzas con basta en punto acanalado (Rib) · Peso: `80 g`
   - Colores: combinaciones de 2 colores (en las fotografías oficiales: Turquesa/Azul, Marrón/Beige, Rosa/Guinda, Gris/Negro) · Talla: `Estándar`
   - Uso: ideal para campaña de invierno.
6. **Cuidados, envíos y devoluciones (comunes en las 5 fichas)**:
   - Cuidados: lavar en seco o a mano con agua fría, evitar fricción, evitar agua caliente, no requiere lavado frecuente.
   - Envíos: rápidos desde EE. UU., envío gratuito dentro de EE. UU., Canadá, Australia, Reino Unido y la UE.
   - Política de devoluciones (Clientes de Estados Unidos): plazo de 5 días tras entrega, procesamiento hasta 10 días hábiles + reembolso aprox. 5 días hábiles, coste de envío de devolución US$ 10, cambios gratuitos, devoluciones en tienda en 48 horas, reembolsos dentro de 14 días naturales al medio de pago original.

---

## 12. Modificaciones de la sección "Nosotros"

Se leyó íntegramente `informacionart.docx` (texto completo + 6 imágenes oficiales embebidas) y se integró en `frontend/src/data/nosotros.ts`, `frontend/src/app/nosotros/page.tsx`, `backend/src/data/settings.json` y `backend/src/controllers/settingsController.ts`:

- **Nuestra historia y Quiénes somos**: se incorporó la narrativa oficial de la pareja de esposos artesanos cusqueños, la herencia familiar en tejido a mano y tintes naturales, los más de 20 años transformando fibra de alpaca en Cusco y el lema oficial _"ARAMAYUS: el arte de los Andes tejido en cada creación."_ Se eliminó la biografía contradictoria anterior y las 4 imágenes rotas del equipo ficticio.
- **Nuestra misión** y **Nuestra visión**: transcritas fielmente en tarjetas editoriales dedicadas.
- **Nuestra filosofía ambiental**: nueva sección editorial acompañada por la fotografía oficial de glaciares altoandinos extraída del documento.
- **Nuestros 5 valores fundamentales**: Respeto por la naturaleza, Compromiso con las comunidades, Identidad cultural, Arte y autenticidad, y Moda consciente.

---

## 13. Procedimiento para reactivar el probador virtual

El código fuente del Probador Virtual (`frontend/src/components/probador/*`, `frontend/src/components/home/VirtualTryOnBanner.tsx`, `frontend/src/app/probador/page.tsx`, `frontend/src/app/modelo-360/page.tsx`) se conserva íntegro y está controlado por un único Feature Flag centralizado:

1. Abrir `frontend/src/config/features.ts` y cambiar el valor por defecto de `ENABLE_VIRTUAL_TRY_ON` a `true`, **o bien** definir en `frontend/.env`:
   ```env
   NEXT_PUBLIC_ENABLE_VIRTUAL_TRY_ON=true
   ```
2. Recompilar y reiniciar el servidor de Next.js:
   ```bash
   cd frontend
   npm run build
   npm run start
   ```
   Al activarse, se restauran automáticamente los accesos en Header, Sidebar, Footer, página de inicio, páginas de productos, `sitemap.xml`, `robots.txt` y las rutas `/probador` y `/modelo-360`.

---

## 14. Mejoras responsive

- Estrategia **Mobile First** verificada desde **375 px** hasta **3440 px** (y contenedores fluidos escalables hasta 5120 px sin deformar proporciones ni estirar líneas de texto).
- **Cuadrícula adaptable**:
  - Inicio (5 prendas): `1` col (320 px) → `2` cols (`390px+`) → `3` cols (`768px+`) → `5` cols (`1280px+`).
  - Catálogo (con `<aside>` sticky + `@container` queries): `1` col → `2` cols → `3` cols → `4–5` cols equilibradas sin tarjetas vacías.
- **Encabezado inteligente** que se oculta al bajar y reaparece al subir, usando `transform` acelerado por GPU sin saltos de layout.
- **Aside de filtros** convertido automáticamente en drawer accesible con botón `Filtros` en `< 1024px`.
- **Footer con acordeones** en dispositivos móviles y columnas completas en pantallas medianas/grandes.
- **Cero desplazamiento horizontal** comprobado en todos los viewports evaluados.

---

## 15. Resultados reales de rendimiento

### Compilación de producción (`next build`)

- **First Load JS compartido**: `87 kB`
- `/` (Inicio): `3.65 kB` (`144 kB` First Load JS)
- `/catalogo`: `5.1 kB` (`121 kB` First Load JS)
- `/nosotros`: `342 B` (`99.2 kB` First Load JS)
- `/producto/[id]` (5 rutas SSG): `9.65 kB` (`126 kB` First Load JS)
- `/probador`: `2.41 kB` (Three.js / React Three Fiber completamente excluidos del bundle público mientras está desactivado)

### Mediciones de laboratorio reales en Chrome Headless (CDP sobre `next start` local)

_Nota: estas son mediciones de laboratorio en entorno local, no datos reales de campo (CrUX)._

| Viewport                  | Ruta                          |    FCP |   Load | CLS | Imágenes Lazy | `srcset` WebP | Overflow X |
| ------------------------- | ----------------------------- | -----: | -----: | --: | ------------: | ------------- | ---------: |
| Mobile 375×812            | `/`                           | 160 ms | 213 ms |   0 |            15 | Sí            |       0 px |
| Mobile 375×812            | `/catalogo`                   |  52 ms |  50 ms |   0 |             8 | Sí            |       0 px |
| Mobile 375×812            | `/producto/chompa-mod-milano` |  72 ms |  67 ms |   0 |            14 | Sí            |       0 px |
| Mobile 375×812            | `/nosotros`                   |  72 ms |  71 ms |   0 |             5 | Sí            |       0 px |
| Tablet 768×1024           | `/catalogo`                   |  52 ms |  46 ms |   0 |             8 | Sí            |       0 px |
| Desktop 1440×900          | `/`                           | 112 ms |  99 ms |   0 |            15 | Sí            |       0 px |
| Desktop 1440×900          | `/catalogo`                   |  48 ms |  43 ms |   0 |             8 | Sí            |       0 px |
| Desktop 1440×900          | `/producto/chompa-mod-milano` |  64 ms |  54 ms |   0 |            14 | Sí            |       0 px |
| Ultrawide 2560×1080       | `/catalogo`                   |  60 ms |  52 ms |   0 |             8 | Sí            |       0 px |
| Super Ultrawide 3440×1440 | `/catalogo`                   |  48 ms |  42 ms |   0 |             8 | Sí            |       0 px |

_Nota sobre Lighthouse CLI_: la herramienta CLI `lighthouse` no estaba instalada globalmente en la máquina local, por lo que las mediciones reales se ejecutaron directamente en **Google Chrome Headless mediante Chrome DevTools Protocol (CDP)** con Performance API (`FCP`, `load`, `CLS`, red y consola).

---

## 16. Resultados de pruebas funcionales

1. **Pruebas unitarias (`npx vitest run`)**: **6 de 6 suites aprobadas, 27 de 27 pruebas aprobadas** (`catalog.official.test.ts`, `cart.test.ts`, `checkout.validation.test.ts`, `priceFormatting.test.ts`, `productLookup.test.ts`, `api.test.ts`).
2. **Verificación de tipos TypeScript**: `npx tsc --noEmit` exitoso (`exit 0`) tanto en `frontend/` como en `backend/`.
3. **Verificación HTTP en servidor de producción (`next start`)**: **65 de 65 aserciones aprobadas**:
   - Todas las rutas públicas (`/`, `/catalogo`, `/nosotros`, `/contacto`, `/carrito`, `/politica-de-privacidad`, `/terminos-y-condiciones`, las 5 páginas `/producto/*`, `/sitemap.xml`, `/robots.txt`) responden `200 OK`.
   - `/probador` y `/modelo-360` responden `404` mientras `ENABLE_VIRTUAL_TRY_ON = false`.
   - Los 35 recursos WebP maestras responden `200 OK` con `Content-Type: image/webp`.
   - Cero apariciones de productos heredados (`Chompa Andina Wari`, `Vestido Pachamama`, `Bolso Tejido Qero`, etc.) ni de enlaces a `/probador`.
4. **Pruebas E2E interactivas en Chrome Headless**:
   - Filtro por categoría `Ruanas` en `/catalogo`: `5 prendas → 3 prendas → 5 prendas` al desactivar.
   - Galería PDP `Chompa Mod Milano`: `6` miniaturas detectadas, cambio activo a segunda fotografía verificado.
   - Selección de talla `M` + botón `Agregar al carrito`: confirmación visual y actualización del badge del carrito verificadas.
   - Apertura del `Sidebar` lateral y cierre con tecla `Escape` verificados.
   - **0 errores de consola**, **0 imágenes rotas**, **0 peticiones HTTP 4xx/5xx** en las 20 combinaciones ruta × viewport.

---

## 17. Errores encontrados y corregidos

1. **Orientación EXIF invertida en fotografías DSLR**: las fotos `.JPG.jpeg` tenían rotación EXIF `6` y `8`; se aplicó `.rotate()` con Sharp antes de exportar a WebP para conservar la orientación vertical correcta.
2. **Cuello de botella de `/_next/image` (WASM)**: en la primera auditoría E2E se detectaron tiempos de FCP de hasta `5,112 ms` por la falta de `sharp` en `frontend/`. Se solucionó generando 70 variantes WebP responsivas (`-480w.webp`, `-960w.webp`) y configurando `webpImageLoader.ts`, reduciendo el FCP a `48–160 ms`.
3. **Error `404` en `/favicon.ico`**: detectado en la primera corrida E2E; resuelto creando `frontend/src/app/icon.svg`.
4. **Error de caché obsoleta `.next` (`PageNotFoundError: /_error`)**: resuelto limpiando la carpeta `.next` previa y añadiendo `not-found.tsx`.
5. **Formulario `<form>` anidado en `checkout/page.tsx`**: corregido reemplazando el `<form>` interno por un `<div>` con `<label htmlFor>` accesibles.
6. **URL `blob:` rota en `backend/src/data/settings.json`**: reemplazada por `/images/brand/manos-tejiendo-alpaca.webp`.
7. **`productLookup.test.ts` usando `node:test` dentro de Vitest**: migrado a `vitest` y ampliado con pruebas de búsqueda por SKU.

---

## 18. Información faltante o pendiente

Respetando la prohibición de inventar información comercial o técnica, se registran los siguientes datos no especificados en los documentos Word proporcionados:

- **Medidas exactas en centímetros por talla** (`M`, `L`, `XL` de `Chompa Mod Milano` y dimensiones exactas ancho × largo de las 3 ruanas y la gorra): no figuran en los `.docx`. La guía de tallas informa honestamente las tallas reales e invita a consultar medidas específicas por Contacto.
- **Inventario numérico exacto (stock por talla/color)**: los documentos no indican cantidades exactas por variante (únicamente disponibilidad general y nota "otros colores bajo pedido" en `Ruana Mod Luna`).
- **Tips de cuidado extendidos**: las 5 fichas mencionan _(Consulte tips de cuidado en elaboración)_; se incluyeron todas las indicaciones reales presentes y se dejó abierta la ampliación futura cuando la marca redacte dicha guía.
- **Definición de moneda local vs. internacional**: los documentos expresan los precios como `$/160.00`, `$/145.00` y `$/45.00` junto a envíos desde EE. UU. y coste de devolución de `10 $`, por lo que se estandarizaron como dólares estadounidenses (`US$`). Confirmar con el equipo comercial si desean mostrar equivalencia en soles (`S/`) en el futuro.
- **Integración de pasarela de pagos real (Culqi / Stripe / MercadoPago)**: el proyecto conserva el flujo existente de carrito y checkout con `tarjeta_simulada` del backend original; queda pendiente conectar credenciales productivas cuando el comercio las proporcione.

---

## 19. Instrucciones para ejecutar el proyecto localmente

### Requisitos previos

- Node.js 18 o superior (probado en Node.js v26.14.0) y npm.

### Frontend (Next.js 14)

```bash
cd frontend
npm install
# Modo desarrollo
npm run dev
# O compilación y ejecución en producción
npm run build
npm run start
```

Abrir en el navegador: `http://localhost:3000`

### Pruebas automatizadas del frontend

```bash
cd frontend
npx vitest run
```

### Backend (opcional, para autenticación, pedidos y panel admin)

```bash
cd backend
npm install
npm run dev
```

Servicio API en `http://localhost:4000` (requiere variables de entorno en `.env` y PostgreSQL activo según `README.md`).

---

## 20. Recomendaciones de mantenimiento futuro

1. **Agregar nuevas prendas**: añadir nuevas fotografías optimizadas en WebP (con variantes `-480w.webp`, `-960w.webp` y maestra `.webp` de máx. `1600px`) y registrar la prenda únicamente en `frontend/src/data/products.ts` para que se propague automáticamente al Inicio, Catálogo, Buscador, Filtros, Páginas SSG y `sitemap.xml`.
2. **Completar tabla de medidas**: cuando Aramayus Art mida cada talla (`M`, `L`, `XL` y dimensiones de ruanas), incorporar la tabla en `ProductDetails.tsx`.
3. **Instalar `sharp` en `frontend/`** si en el futuro se cargan imágenes externas dinámicas desde Supabase/Cloudinary para mantener optimización nativa rápida.
4. **Reactivación del Probador Virtual**: cuando existan capturas 360° de las 5 prendas actuales, activar `ENABLE_VIRTUAL_TRY_ON = true` en `frontend/src/config/features.ts`.
5. **Auditoría Lighthouse en producción**: una vez desplegado en dominio público HTTPS, ejecutar Lighthouse (móvil y escritorio) y monitorear Core Web Vitals reales mediante Search Console / CrUX.
