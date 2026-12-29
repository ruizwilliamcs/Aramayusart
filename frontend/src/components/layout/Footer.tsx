'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Instagram,
  Facebook,
  Mail,
  Phone,
  MessageCircle,
  ChevronDown,
  MapPin,
  Clock,
} from 'lucide-react'
import { ENABLE_VIRTUAL_TRY_ON } from '@/config/features'

interface FooterSection {
  id: string
  title: string
  links: { label: string; href: string }[]
}

export function Footer() {
  const [openSection, setOpenSection] = useState<string | null>(null)

  const sections: FooterSection[] = [
    {
      id: 'navegacion',
      title: 'Navegación',
      links: [
        { label: 'Inicio', href: '/' },
        { label: 'Catálogo', href: '/catalogo' },
        { label: 'Nosotros', href: '/nosotros' },
        ...(ENABLE_VIRTUAL_TRY_ON
          ? [{ label: 'Probador Virtual', href: '/probador' }]
          : []),
        { label: 'Contacto', href: '/contacto' },
      ],
    },
    {
      id: 'coleccion',
      title: 'Colección Oficial',
      links: [
        { label: 'Chompa Mod Milano', href: '/producto/chompa-mod-milano' },
        { label: 'Ruana Mod Luna', href: '/producto/ruana-mod-luna' },
        { label: 'Ruana Mod Tocapu', href: '/producto/ruana-mod-tocapu' },
        { label: 'Ruana Mod Tocapu Tierra', href: '/producto/ruana-mod-tocapu-tierra' },
        { label: 'Gorra Doble Cara', href: '/producto/gorra-doble-cara' },
      ],
    },
    {
      id: 'informacion',
      title: 'Información',
      links: [
        { label: 'Nuestra Historia', href: '/nosotros' },
        { label: 'Política de Privacidad', href: '/politica-de-privacidad' },
        { label: 'Términos y Condiciones', href: '/terminos-y-condiciones' },
        { label: 'Mi Carrito', href: '/carrito' },
      ],
    },
  ]

  const socialItems = [
    { icon: Instagram, label: 'Instagram de Aramayus Art', href: 'https://www.instagram.com/aramayusart_?utm_source=ig_web_button_share_sheet&cnvx=ZDNlZDc0MzIxNw==' },
    { icon: Facebook, label: 'Facebook de Aramayus Art', href: 'https://www.facebook.com/amarayusart' },
    { icon: Mail, label: 'Correo electrónico aramayuscus@gmail.com', href: 'mailto:aramayuscus@gmail.com' },
    { icon: Phone, label: 'Teléfono +51 985 593 878', href: 'tel:+51985593878' },
    { icon: MessageCircle, label: 'WhatsApp de Aramayus Art', href: 'https://wa.me/51985593878' },
  ]

  const toggle = (id: string) =>
    setOpenSection((curr) => (curr === id ? null : id))

  return (
    <footer className="bg-[#120700] text-wool-cream border-t border-inca-gold/20 mt-auto">
      <div className="andean-divider" aria-hidden="true" />

      <div className="container-aramayus py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Identidad de Marca */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-heading font-semibold tracking-[0.04em] text-2xl sm:text-3xl text-inca-gold block">
                Aramayus Art
              </span>
              <span className="text-[10px] tracking-[0.24em] uppercase text-wool-cream/65 font-sans">
                Textil Artesanal Andino · Cusco, Perú
              </span>
            </Link>
            <p className="text-wool-cream/70 text-sm leading-relaxed max-w-md">
              ARAMAYUS: el arte de los Andes tejido en cada creación. Prendas
              artesanales peruanas elaboradas en fibra de alpaca con identidad
              cultural, diseño contemporáneo y moda consciente.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              {socialItems.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="w-10 h-10 border border-wool-cream/20 flex items-center justify-center text-wool-cream/70 hover:border-inca-gold hover:text-inca-gold hover:bg-inca-gold/10 transition-all rounded-sm"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Secciones con acordeón en móvil y columnas en desktop */}
          {sections.map((section) => {
            const isOpen = openSection === section.id
            return (
              <div
                key={section.id}
                className="border-b border-wool-cream/10 pb-3 md:border-0 md:pb-0"
              >
                <button
                  type="button"
                  onClick={() => toggle(section.id)}
                  aria-expanded={isOpen}
                  className="md:hidden w-full flex items-center justify-between py-2 text-left"
                >
                  <span className="text-inca-gold text-xs font-semibold tracking-[0.18em] uppercase">
                    {section.title}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-wool-cream/60 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <h3 className="hidden md:block text-inca-gold text-[11px] font-semibold tracking-[0.2em] uppercase mb-4 font-sans">
                  {section.title}
                </h3>

                <ul
                  className={`space-y-2.5 pt-2 md:pt-0 ${
                    isOpen ? 'block' : 'hidden md:block'
                  }`}
                >
                  {section.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-wool-cream/70 text-sm hover:text-inca-gold transition-colors inline-block py-0.5"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        {/* Franja de contacto comercial */}
        <div className="mt-10 pt-8 border-t border-wool-cream/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-wool-cream/70">
          <div className="flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-inca-gold flex-shrink-0" aria-hidden="true" />
            <span>Av. El Sol 123, Centro Histórico — Cusco, Perú</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone className="w-4 h-4 text-inca-gold flex-shrink-0" aria-hidden="true" />
            <a href="tel:+51984000000" className="hover:text-inca-gold transition-colors">
              +51 984 000 000
            </a>
          </div>
          <div className="flex items-center gap-2.5">
            <Mail className="w-4 h-4 text-inca-gold flex-shrink-0" aria-hidden="true" />
            <a href="mailto:hola@aramayusart.com" className="hover:text-inca-gold transition-colors">
              hola@aramayusart.com
            </a>
          </div>
          <div className="flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-inca-gold flex-shrink-0" aria-hidden="true" />
            <span>Lun–Sab: 9:00 am – 7:00 pm</span>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-wool-cream/10 bg-black/30 py-4">
        <div className="container-aramayus flex flex-col sm:flex-row gap-2 justify-between items-center text-center sm:text-left">
          <span className="text-wool-cream/55 text-xs">
            © {new Date().getFullYear()} Aramayus Art · Todos los derechos reservados
          </span>
          <span className="text-wool-cream/50 text-xs">
            Hecho con orgullo en los Andes del Perú
          </span>
        </div>
      </div>
    </footer>
  )
}
