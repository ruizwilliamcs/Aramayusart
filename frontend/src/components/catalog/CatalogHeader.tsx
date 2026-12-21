import { Breadcrumbs } from '@components/shared/Breadcrumbs'

export function CatalogHeader() {
  return (
    <section className="bg-andean-black text-wool-cream py-10 sm:py-14 border-b border-inca-gold/20">
      <div className="container-aramayus">
        <Breadcrumbs
          items={[
            { label: 'Inicio', href: '/' },
            { label: 'Catálogo' },
          ]}
          className="mb-4 [&_a]:text-wool-cream/65 [&_span]:text-wool-cream"
        />
        <p className="text-inca-gold text-[11px] font-semibold tracking-[0.24em] uppercase mb-2">
          Colección Oficial · Fibra de Alpaca de los Andes
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="heading-section font-heading text-wool-cream">
              Catálogo de Prendas Artesanales
            </h1>
            <p className="text-wool-cream/70 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
              Explora nuestras cinco prendas exclusivas tejidas en Perú: chompas,
              ruanas en punto jacquard y gorras doble cara en fina fibra de alpaca.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
