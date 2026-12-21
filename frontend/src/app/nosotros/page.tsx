import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  Leaf,
  Users,
  Landmark,
  Sparkles,
  HeartHandshake,
  MapPin,
  ArrowRight,
  Mountain,
  Compass,
  Target,
} from 'lucide-react'
import { NOSOTROS_OFFICIAL } from '@/data/nosotros'
import { Breadcrumbs } from '@components/shared/Breadcrumbs'
import { AndeanDivider } from '@components/shared/AndeanDivider'

export const metadata: Metadata = {
  title: 'Nosotros — Historia, Misión, Visión y Valores | Aramayus Art',
  description:
    'Conoce la historia de Aramayus Art: más de 20 años transformando la noble fibra de alpaca de los Andes en arte textil, moda consciente e identidad cusqueña.',
  alternates: { canonical: '/nosotros' },
}

const VALUE_ICONS = {
  naturaleza: Leaf,
  comunidades: Users,
  identidad: Landmark,
  arte: Sparkles,
  moda: HeartHandshake,
} as const

export default function NosotrosPage() {
  return (
    <div className="min-h-screen bg-wool-cream">
      {/* ── Hero Editorial ── */}
      <section className="relative min-h-[62vh] lg:min-h-[68vh] flex items-end overflow-hidden bg-andean-black text-wool-cream">
        <div className="absolute inset-0">
          <Image
            src={NOSOTROS_OFFICIAL.heroImage}
            alt="Manos artesanas cusqueñas tejiendo fibra natural de alpaca"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-andean-black via-andean-black/50 to-andean-black/30" />
        </div>

        <div className="relative z-10 container-aramayus pt-12 pb-14 lg:pb-20">
          <Breadcrumbs
            items={[
              { label: 'Inicio', href: '/' },
              { label: 'Nosotros' },
            ]}
            className="mb-6 [&_a]:text-wool-cream/70 [&_span]:text-wool-cream"
          />
          <p className="text-inca-gold text-[11px] font-semibold tracking-[0.26em] uppercase mb-3">
            {NOSOTROS_OFFICIAL.eyebrow}
          </p>
          <h1 className="heading-artisan font-display text-wool-cream max-w-4xl">
            {NOSOTROS_OFFICIAL.title}
          </h1>
          <p className="text-wool-cream/85 text-base sm:text-lg mt-5 max-w-2xl leading-relaxed font-light">
            {NOSOTROS_OFFICIAL.tagline}
          </p>
        </div>
      </section>

      <AndeanDivider />

      {/* ── Quiénes somos / Historia de la marca ── */}
      <section
        aria-labelledby="historia-heading"
        className="container-aramayus py-16 lg:py-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="section-eyebrow">Quiénes somos · Herencia familiar</p>
            <h2
              id="historia-heading"
              className="heading-section font-heading text-andean-black"
            >
              Más de 20 años tejiendo arte, identidad y tradición en Cusco
            </h2>
            <div className="space-y-4 text-stone-700 text-sm sm:text-base leading-relaxed">
              {NOSOTROS_OFFICIAL.storyParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <blockquote className="border-l-4 border-inca-gold bg-white px-5 py-4 rounded-r-sm shadow-sm">
              <p className="font-sans italic font-medium text-base sm:text-lg text-andean-black">
                &ldquo;{NOSOTROS_OFFICIAL.tagline}&rdquo;
              </p>
            </blockquote>
            <div className="pt-2">
              <Link href="/catalogo" className="btn-dark">
                Explorar nuestra colección
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-center">
            <div className="col-span-7 relative aspect-[4/5] rounded-sm overflow-hidden shadow-xl border border-warm-stone">
              <Image
                src={NOSOTROS_OFFICIAL.storyImages.loom}
                alt="Tejedora andina en telar tradicional con fibras naturales teñidas"
                fill
                loading="lazy"
                decoding="async"
                sizes="(max-width: 1024px) 58vw, 28vw"
                className="object-cover"
              />
            </div>
            <div className="col-span-5 space-y-4">
              <div className="relative aspect-[3/4] rounded-sm overflow-hidden shadow-lg border border-warm-stone">
                <Image
                  src={NOSOTROS_OFFICIAL.storyImages.herder}
                  alt="Familia criadora de alpacas en las alturas andinas"
                  fill
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 1024px) 40vw, 20vw"
                  className="object-cover"
                />
              </div>
              <div className="bg-andean-black text-wool-cream p-5 rounded-sm border border-inca-gold/30">
                <p className="font-heading text-3xl text-inca-gold font-bold">20+</p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-wool-cream/80 mt-1">
                  Años transformando fibra de alpaca en Cusco
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Misión y Visión oficiales ── */}
      <section
        aria-labelledby="mision-vision-heading"
        className="bg-warm-mid py-16 lg:py-24 border-y border-warm-stone/80"
      >
        <div className="container-aramayus">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="section-eyebrow">Propósito institucional</p>
            <h2
              id="mision-vision-heading"
              className="heading-section font-heading text-andean-black"
            >
              Nuestra Misión y Visión
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <article className="bg-white border border-warm-stone rounded-sm p-8 sm:p-10 shadow-sm space-y-4">
              <div className="w-11 h-11 rounded-sm bg-inca-gold/15 text-inca-gold-dark flex items-center justify-center">
                <Target className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-inca-gold-dark">
                01 · Propósito
              </p>
              <h3 className="font-heading text-2xl sm:text-3xl text-andean-black">
                {NOSOTROS_OFFICIAL.mission.title}
              </h3>
              <div className="space-y-3 text-sm sm:text-base text-stone-700 leading-relaxed">
                {NOSOTROS_OFFICIAL.mission.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </article>

            <article className="bg-white border border-warm-stone rounded-sm p-8 sm:p-10 shadow-sm space-y-4">
              <div className="w-11 h-11 rounded-sm bg-coca-green/15 text-coca-green flex items-center justify-center">
                <Compass className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-coca-green">
                02 · Horizonte
              </p>
              <h3 className="font-heading text-2xl sm:text-3xl text-andean-black">
                {NOSOTROS_OFFICIAL.vision.title}
              </h3>
              <div className="space-y-3 text-sm sm:text-base text-stone-700 leading-relaxed">
                {NOSOTROS_OFFICIAL.vision.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── Nuestra Filosofía Ambiental ── */}
      <section
        aria-labelledby="filosofia-ambiental-heading"
        className="bg-andean-black text-wool-cream py-16 lg:py-24"
      >
        <div className="container-aramayus grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative aspect-[16/10] rounded-sm overflow-hidden border border-inca-gold/30 shadow-2xl">
              <Image
                src={NOSOTROS_OFFICIAL.storyImages.glacier}
                alt="Glaciares y ecosistemas altoandinos de Cusco, origen de la fibra de alpaca"
                fill
                loading="lazy"
                decoding="async"
                sizes="(max-width: 1024px) 95vw, 48vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-andean-black/80 via-transparent to-transparent flex items-end p-5">
                <div className="flex items-center gap-2 text-wool-cream text-xs sm:text-sm font-medium">
                  <MapPin className="w-4 h-4 text-inca-gold flex-shrink-0" aria-hidden="true" />
                  <span>Ecosistemas Altoandinos · Cusco, Perú</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
            <div className="inline-flex items-center gap-2 text-inca-gold text-[11px] font-semibold uppercase tracking-[0.24em]">
              <Mountain className="w-4 h-4" aria-hidden="true" />
              Compromiso con los Andes
            </div>
            <h2
              id="filosofia-ambiental-heading"
              className="heading-section font-heading text-wool-cream"
            >
              {NOSOTROS_OFFICIAL.environmentalPhilosophy.title}
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-wool-cream/80 leading-relaxed">
              {NOSOTROS_OFFICIAL.environmentalPhilosophy.paragraphs.map(
                (p, idx) => (
                  <p key={idx}>{p}</p>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Nuestros 5 Valores Fundamentales ── */}
      <section
        aria-labelledby="valores-heading"
        className="container-aramayus py-16 lg:py-24"
      >
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="section-eyebrow">Principios que guían cada tejido</p>
          <h2
            id="valores-heading"
            className="heading-section font-heading text-andean-black"
          >
            Nuestros 5 valores fundamentales
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {NOSOTROS_OFFICIAL.values.map((val, idx) => {
            const Icon = VALUE_ICONS[val.key]
            return (
              <article
                key={val.key}
                className="bg-white border border-warm-stone rounded-sm p-6 shadow-sm hover:shadow-md hover:border-inca-gold/50 transition-all flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-sm bg-inca-gold/12 text-inca-gold-dark flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-heading text-lg text-stone-300 font-bold">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-heading text-lg text-andean-black mb-2.5">
                  {val.title}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  {val.description}
                </p>
              </article>
            )
          })}
        </div>
      </section>

      {/* ── Identidad Andina y Moda Consciente (Cierre editorial) ── */}
      <section className="bg-warm-mid border-t border-warm-stone py-16 lg:py-20">
        <div className="container-aramayus grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] rounded-sm overflow-hidden shadow-md border border-warm-stone">
              <Image
                src={NOSOTROS_OFFICIAL.storyImages.conscious}
                alt="Moda consciente y diseño contemporáneo en fibra natural de los Andes"
                fill
                loading="lazy"
                decoding="async"
                sizes="(max-width: 1024px) 46vw, 20vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[3/4] rounded-sm overflow-hidden shadow-md border border-warm-stone mt-6">
              <Image
                src={NOSOTROS_OFFICIAL.storyImages.ausangate}
                alt="Paisaje andino de Ausangate en Cusco, Perú"
                fill
                loading="lazy"
                decoding="async"
                sizes="(max-width: 1024px) 46vw, 20vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            <p className="section-eyebrow">Del corazón de Cusco al mundo</p>
            <h2 className="heading-section font-heading text-andean-black">
              Lleva contigo el arte textil de los Andes
            </h2>
            <p className="text-sm sm:text-base text-stone-700 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Cada prenda de Aramayus Art honra el trabajo de las familias
              criadoras y artesanas, preservando el patrimonio textil andino y
              ofreciendo calidad duradera en fibra natural de alpaca.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-3.5 pt-2">
              <Link href="/catalogo" className="btn-dark px-8">
                Ver colección oficial
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link href="/contacto" className="btn-outline-dark px-8">
                Contáctanos
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
