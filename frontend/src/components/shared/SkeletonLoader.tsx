export function SkeletonBlock({ className = '' }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-sm bg-warm-stone/70 ${className}`}
      aria-hidden="true"
    />
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="card overflow-hidden" aria-hidden="true">
      <SkeletonBlock className="w-full aspect-[3/4] rounded-none" />
      <div className="p-4 space-y-3">
        <SkeletonBlock className="h-3 w-20" />
        <SkeletonBlock className="h-5 w-3/4" />
        <SkeletonBlock className="h-3 w-1/2" />
        <div className="flex items-center justify-between pt-2">
          <SkeletonBlock className="h-5 w-24" />
          <SkeletonBlock className="h-9 w-20" />
        </div>
      </div>
    </div>
  )
}

export function ProductGridSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div
      className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5"
      role="status"
      aria-label="Cargando productos"
    >
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  )
}

export function ProductDetailSkeleton() {
  return (
    <div
      className="container-aramayus py-8 grid grid-cols-1 lg:grid-cols-12 gap-10"
      role="status"
      aria-label="Cargando detalle de prenda"
    >
      <div className="lg:col-span-7 flex gap-4">
        <div className="hidden sm:flex flex-col gap-3 w-20">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonBlock key={i} className="w-20 aspect-[3/4]" />
          ))}
        </div>
        <SkeletonBlock className="flex-1 aspect-[3/4]" />
      </div>
      <div className="lg:col-span-5 space-y-5">
        <SkeletonBlock className="h-3 w-28" />
        <SkeletonBlock className="h-10 w-3/4" />
        <SkeletonBlock className="h-7 w-32" />
        <SkeletonBlock className="h-20 w-full" />
        <SkeletonBlock className="h-12 w-full" />
        <SkeletonBlock className="h-12 w-full" />
      </div>
    </div>
  )
}
