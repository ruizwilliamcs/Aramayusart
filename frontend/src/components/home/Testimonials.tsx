import { ENABLE_VIRTUAL_TRY_ON } from '@/config/features'

const TESTIMONIALS = [
  {
    name: 'María Ríos',
    location: 'Lima, Perú',
    initials: 'MR',
    color: 'bg-red-50 text-wiphala-red',
    requiresTryOn: false,
    text: 'La chompa andina que compré es de una calidad excepcional. Se nota el amor y la técnica detrás de cada puntada.',
  },
  {
    name: 'Jorge Castro',
    location: 'Cusco, Perú',
    initials: 'JC',
    color: 'bg-green-50 text-coca-green',
    requiresTryOn: true,
    text: 'El probador virtual es una maravilla. Pude elegir la talla perfecta sin necesidad de ir a la tienda.',
  },
  {
    name: 'Sofía López',
    location: 'Madrid, España',
    initials: 'SL',
    color: 'bg-purple-50 text-textile-purple',
    requiresTryOn: false,
    text: 'Recibí mi pedido perfectamente empacado. Los colores son exactamente como en las fotos. ¡Volveré a comprar!',
  },
  {
    name: 'André Petit',
    location: 'París, Francia',
    initials: 'AP',
    color: 'bg-amber-50 text-inca-gold-dark',
    requiresTryOn: false,
    text: 'Compré una pieza para un regalo y el destinatario quedó emocionado. Arte peruano auténtico y de primera calidad.',
  },
]

export function Testimonials() {
  const visible = TESTIMONIALS.filter(
    (t) => !t.requiresTryOn || ENABLE_VIRTUAL_TRY_ON,
  )

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="py-16 lg:py-20 bg-wool-cream"
    >
      <div className="container-editorial">
        <div className="text-center mb-12">
          <p className="section-eyebrow">Lo que dicen</p>
          <h2
            id="testimonials-heading"
            className="heading-section font-display text-andean-black"
          >
            Clientes satisfechos
          </h2>
        </div>

        <div
          className={`grid grid-cols-1 gap-6 ${
            visible.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
          }`}
        >
          {visible.map((t) => (
            <article key={t.name} className="card p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div
                  className="text-inca-gold tracking-widest mb-3 text-sm"
                  aria-label="5 de 5 estrellas"
                >
                  ★★★★★
                </div>
                <p className="font-display italic text-base leading-relaxed text-stone-700 mb-5">
                  &ldquo;{t.text}&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-3 pt-3 border-t border-warm-stone/60">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 ${t.color}`}
                  aria-hidden="true"
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-andean-black">
                    {t.name}
                  </div>
                  <div className="text-xs text-stone-500">{t.location}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
