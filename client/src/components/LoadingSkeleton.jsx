export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      <div className="aspect-[3/4] animate-shimmer bg-mist" />
      <div className="space-y-2">
        <div className="h-3 w-3/4 animate-shimmer bg-mist" />
        <div className="h-3 w-1/3 animate-shimmer bg-mist" />
      </div>
    </div>
  )
}

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-14">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  )
}

export function HeroSkeleton() {
  return <div className="relative h-[70vh] md:h-[85vh] animate-shimmer bg-mist" />
}

export function PageSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-8">
      <div className="h-10 w-48 animate-shimmer bg-mist" />
      <ProductGridSkeleton count={4} />
    </div>
  )
}
