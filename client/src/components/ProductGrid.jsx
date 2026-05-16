import ProductCard from './ProductCard'
import { ProductGridSkeleton } from './LoadingSkeleton'

export default function ProductGrid({
  products,
  loading = false,
  onQuickAdd,
  emptyMessage = 'No products found.',
}) {
  if (loading) return <ProductGridSkeleton />

  if (!products.length) {
    return (
      <p className="text-center text-stone py-24 text-sm uppercase tracking-widest">
        {emptyMessage}
      </p>
    )
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-14">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onQuickAdd={onQuickAdd} />
      ))}
    </div>
  )
}
