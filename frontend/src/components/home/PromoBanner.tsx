export function PromoBanner() {
  return (
    <div
      role="region"
      aria-label="Aviso de envíos"
      className="bg-wiphala-red text-center px-4 py-2 text-[11px] tracking-[0.16em] uppercase text-wool-cream/95"
    >
      Hecho en Perú · Fibra de Alpaca de los Andes{' '}
      <span className="hidden sm:inline">
        {'· '}
        <span className="text-yellow-200 font-semibold">Envío gratuito</span> en
        EE. UU., Canadá, Australia, Reino Unido y la UE
      </span>
    </div>
  )
}
