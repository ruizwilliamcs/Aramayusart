'use client'

import { useState } from 'react'
import toast from 'react-hot-toast'

export function NewsletterBanner() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    toast.success('¡Suscripción exitosa! Bienvenido/a a la familia Aramayus.')
    setEmail('')
  }

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="bg-coca-green py-16 lg:py-20 text-center px-4"
    >
      <div className="container-editorial max-w-2xl">
        <p className="text-inca-gold text-[11px] font-semibold tracking-[0.24em] uppercase mb-2.5">
          Comunidad Aramayus Art
        </p>
        <h2
          id="newsletter-heading"
          className="font-heading text-3xl sm:text-4xl text-wool-cream mb-3 leading-tight"
        >
          Sé el primero en conocer las nuevas colecciones
        </h2>
        <p className="text-wool-cream/80 text-sm sm:text-base mb-8 max-w-lg mx-auto">
          Recibe noticias sobre nuevos diseños, la historia detrás de cada prenda
          y el arte textil de los Andes.
        </p>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Correo electrónico
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tucorreo@email.com"
            className="flex-1 px-4 py-3 min-h-[44px] rounded-sm bg-white/15 border border-white/25 text-wool-cream placeholder:text-wool-cream/60 text-sm focus:outline-none focus:border-inca-gold"
          />
          <button type="submit" className="btn-primary whitespace-nowrap px-7">
            Suscribirme
          </button>
        </form>
      </div>
    </section>
  )
}
