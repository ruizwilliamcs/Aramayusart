'use client'

import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react'
import toast from 'react-hot-toast'
import { Breadcrumbs } from '@components/shared/Breadcrumbs'

export default function ContactoPage() {
  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    email: '',
    asunto: '',
    mensaje: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.nombre.trim() || !form.email.trim() || !form.mensaje.trim()) {
      toast.error('Por favor completa tu nombre, correo electrónico y mensaje.')
      return
    }
    toast.success('¡Gracias por escribirnos! Te responderemos muy pronto.')
    setForm({ nombre: '', apellido: '', email: '', asunto: '', mensaje: '' })
  }

  return (
    <div className="min-h-screen bg-wool-cream py-10 lg:py-16">
      <div className="container-editorial">
        <Breadcrumbs
          items={[
            { label: 'Inicio', href: '/' },
            { label: 'Contacto' },
          ]}
          className="mb-6"
        />

        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <p className="section-eyebrow">Estamos para ti</p>
          <h1 className="heading-section font-display text-andean-black mb-3">
            Contacto
          </h1>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            ¿Tienes alguna consulta sobre nuestras cinco prendas oficiales,
            combinaciones bajo pedido o envíos internacionales? Escríbenos.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Formulario accesible */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 lg:p-10 rounded-sm shadow-sm border border-warm-stone">
            <h2 className="text-2xl font-display text-andean-black mb-6">
              Envíanos un mensaje
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-nombre"
                    className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5"
                  >
                    Nombre *
                  </label>
                  <input
                    id="contact-nombre"
                    type="text"
                    required
                    value={form.nombre}
                    onChange={(e) =>
                      setForm({ ...form, nombre: e.target.value })
                    }
                    className="input-base w-full"
                    placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-apellido"
                    className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5"
                  >
                    Apellido
                  </label>
                  <input
                    id="contact-apellido"
                    type="text"
                    value={form.apellido}
                    onChange={(e) =>
                      setForm({ ...form, apellido: e.target.value })
                    }
                    className="input-base w-full"
                    placeholder="Tu apellido"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5"
                >
                  Correo Electrónico *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="input-base w-full"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-asunto"
                  className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5"
                >
                  Asunto
                </label>
                <input
                  id="contact-asunto"
                  type="text"
                  value={form.asunto}
                  onChange={(e) => setForm({ ...form, asunto: e.target.value })}
                  className="input-base w-full"
                  placeholder="¿En qué podemos ayudarte?"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-mensaje"
                  className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5"
                >
                  Mensaje *
                </label>
                <textarea
                  id="contact-mensaje"
                  rows={5}
                  required
                  value={form.mensaje}
                  onChange={(e) =>
                    setForm({ ...form, mensaje: e.target.value })
                  }
                  className="input-base w-full"
                  placeholder="Escribe tu mensaje aquí..."
                />
              </div>

              <button type="submit" className="btn-primary w-full">
                <Send className="w-4 h-4" aria-hidden="true" />
                Enviar Mensaje
              </button>
            </form>
          </div>

          {/* Información de contacto */}
          <aside className="lg:col-span-5 space-y-6 bg-white p-6 sm:p-8 rounded-sm border border-warm-stone shadow-sm">
            <div>
              <h2 className="text-2xl font-display text-andean-black mb-3">
                Información
              </h2>
              <p className="text-stone-600 text-sm leading-relaxed">
                ¿Tienes alguna duda sobre nuestras colecciones, envíos o quieres
                consultar colores disponibles bajo pedido? Contáctanos y nuestro
                equipo te responderá lo antes posible.
              </p>
            </div>

            <div className="space-y-5 pt-2">
              {[
                {
                  icon: MapPin,
                  title: 'Nuestra Tienda Principal',
                  body: 'Av. El Sol 123, Centro Histórico — Cusco, Perú',
                },
                {
                  icon: Phone,
                  title: 'Teléfono',
                  body: '+51 984 000 000',
                },
                {
                  icon: Mail,
                  title: 'Email',
                  body: 'hola@aramayusart.com',
                },
                {
                  icon: Clock,
                  title: 'Horario de Atención',
                  body: 'Lunes a Sábado: 9:00 am – 7:00 pm · Domingos: Cerrado',
                },
              ].map(({ icon: Icon, title, body }) => (
                <div key={title} className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-inca-gold/12 rounded-sm flex items-center justify-center flex-shrink-0 text-inca-gold-dark">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-andean-black">
                      {title}
                    </h3>
                    <p className="text-sm text-stone-600 mt-0.5 leading-relaxed">
                      {body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
