import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Leaf, Users, Sparkles } from 'lucide-react'
import { NOSOTROS_OFFICIAL } from '@/data/nosotros'

export function BrandStoryPreview() {
  return (
    <section
      id="historia"
      aria-labelledby="story-preview-heading"
      className="bg-andean-black text-wool-cream py-16 lg:py-24"
    >
      <div className="container-aramayus grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-inca-gold text-[11px] font-semibold tracking-[0.24em] uppercase">
            {NOSOTROS_OFFICIAL.eyebrow}
          </p>
          <h2
            id="story-preview-heading"
            className="heading-section font-display text-wool-cream"
          >
            {NOSOTROS_OFFICIAL.title}
          </h2>
          <p className="text-wool-cream/80 text-sm sm:text-base leading-relaxed">
            {NOSOTROS_OFFICIAL.storyParagraphs[1]}
          </p>
          <p className="text-wool-cream/70 text-sm sm:text-base leading-relaxed">
            {NOSOTROS_OFFICIAL.storyParagraphs[2]}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {[
              { icon: Sparkles, label: 'Legado cusqueño', desc: 'Más de 20 años creando arte textil' },
              { icon: Users, label: 'Comunidades', desc: 'Trabajo junto a criadores y artesanos' },
              { icon: Leaf, label: 'Moda consciente', desc: 'Fibra noble y respeto por los Andes' },
            ].map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="bg-white/5 border border-white/10 rounded-sm p-4"
              >
                <Icon className="w-4 h-4 text-inca-gold mb-2" aria-hidden="true" />
                <p className="text-xs font-semibold text-wool-cream">{label}</p>
                <p className="text-[11px] text-wool-cream/65 mt-1 leading-snug">
                  {desc}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-3">
            <Link href="/nosotros" className="btn-primary">
              Conoce nuestra historia completa
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <div className="relative aspect-[4/5] rounded-sm overflow-hidden border border-inca-gold/25">
            <Image
              src={NOSOTROS_OFFICIAL.storyImages.loom}
              alt="Artesana cusqueña tejiendo en telar tradicional andino"
              fill
              loading="lazy"
              decoding="async"
              sizes="(max-width: 1024px) 48vw, 24vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4/5] rounded-sm overflow-hidden border border-inca-gold/25 mt-6">
            <Image
              src={NOSOTROS_OFFICIAL.heroImage}
              alt="Manos artesanas tejiendo fibra natural de alpaca"
              fill
              loading="lazy"
              decoding="async"
              sizes="(max-width: 1024px) 48vw, 24vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
