'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { heroApi } from '@services/api'

export function HeroBanner() {
  const [videoUrl, setVideoUrl] = useState<string | null>(null)
  const [videoEnabled, setVideoEnabled] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)

  useEffect(() => {
    let active = true
    heroApi
      .get()
      .then(({ data }) => {
        if (!active) return
        setVideoUrl(data?.videoUrl ?? null)
        setVideoEnabled(Boolean(data?.enabled))
      })
      .catch(() => {
        // Conserva la fotografía editorial de fondo si la API no está activa.
      })

    return () => {
      active = false
    }
  }, [])

  const showVideo = Boolean(videoEnabled && videoUrl && !videoFailed)

  return (
    <section
      aria-label="Presentación principal de Aramayus Art"
      className="relative min-h-[78vh] lg:min-h-[82vh] flex items-center overflow-hidden bg-andean-black text-wool-cream"
    >
      {/* Fondo institucional optimizado en WebP (LCP prioritario) */}
      <div className="absolute inset-0 z-0">
        {showVideo ? (
          <video
            key={videoUrl}
            src={videoUrl!}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/brand/hero-textil-andino.webp"
            onError={() => setVideoFailed(true)}
            className="h-full w-full object-cover opacity-35"
            aria-hidden="true"
          />
        ) : (
          <Image
            src="/images/brand/hero-textil-andino.webp"
            alt="Aramayus Art — Textil artesanal andino tejido en Cusco"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-andean-black via-andean-black/85 to-andean-black/65" />
      </div>

      {/* Composición editorial equilibrada para móvil, desktop y ultrawide */}
      <div className="relative z-10 container-aramayus py-14 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7 text-center lg:text-left">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-inca-gold">
            Cusco, Perú · Más de 20 años de arte textil en los Andes
          </p>

          <h1 className="heading-hero font-heading text-wool-cream mb-6 max-w-2xl mx-auto lg:mx-0">
            Arte que viste,
            <br />
            <em className="text-inca-gold not-italic lg:italic">
              alma que perdura
            </em>
          </h1>

          <p className="mb-9 max-w-xl mx-auto lg:mx-0 text-sm sm:text-base lg:text-lg font-light leading-relaxed text-wool-cream/80">
            Prendas artesanales únicas, elaboradas por manos peruanas con fibra
            noble de alpaca y técnicas ancestrales transmitidas de generación en
            generación.
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-3.5">
            <Link
              href="/catalogo"
              className="btn-primary shadow-lg shadow-inca-gold/20 px-7"
            >
              Explorar colección
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/nosotros"
              className="btn-secondary bg-white/5 backdrop-blur-sm px-7"
            >
              Nuestra historia
            </Link>
          </div>

          <div className="mt-12 pt-7 border-t border-white/15 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0">
            {[
              ['20+', 'Años de legado'],
              ['100%', 'Hecho en Perú'],
              ['5', 'Piezas de colección'],
            ].map(([num, label]) => (
              <div key={label} className="text-center lg:text-left">
                <div className="font-heading text-2xl sm:text-3xl text-inca-gold">
                  {num}
                </div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-wool-cream/65">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mosaico editorial con fotografías oficiales de la colección */}
        <div className="lg:col-span-5 hidden sm:grid grid-cols-2 gap-4 max-w-lg mx-auto lg:max-w-none w-full">
          <Link
            href="/producto/ruana-mod-tocapu"
            className="group relative aspect-[3/4] rounded-sm overflow-hidden border border-inca-gold/30 shadow-2xl"
          >
            <Image
              src="/images/products/ruana-mod-tocapu/01-principal.webp"
              alt="Ruana Mod Tocapu en 100% Baby Alpaca"
              fill
              priority
              sizes="(max-width: 1024px) 45vw, 22vw"
              className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-andean-black/85 via-transparent to-transparent flex items-end p-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-inca-gold">
                  100% Baby Alpaca
                </p>
                <p className="font-heading text-base text-wool-cream">
                  Ruana Mod Tocapu
                </p>
              </div>
            </div>
          </Link>

          <Link
            href="/producto/chompa-mod-milano"
            className="group relative aspect-[3/4] rounded-sm overflow-hidden border border-inca-gold/30 shadow-2xl translate-y-6"
          >
            <Image
              src="/images/products/chompa-mod-milano/01-principal.webp"
              alt="Chompa Mod Milano en 100% Baby Alpaca"
              fill
              priority
              sizes="(max-width: 1024px) 45vw, 22vw"
              className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-andean-black/85 via-transparent to-transparent flex items-end p-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-inca-gold">
                  Tejida a mano
                </p>
                <p className="font-heading text-base text-wool-cream">
                  Chompa Mod Milano
                </p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
