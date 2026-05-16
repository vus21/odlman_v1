import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { formatPrice } from '../utils/formatPrice'

export default function ProductCard({ product, onQuickAdd }) {
  const hasSale = product.originalPrice && product.originalPrice > product.price

  return (
    <article className="group relative">
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-mist mb-4">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/5 transition-colors duration-500" />

          {product.new && (
            <span className="absolute top-3 left-3 bg-snow text-ink text-[10px] uppercase tracking-[0.15em] px-2 py-1">
              New
            </span>
          )}
          {hasSale && (
            <span className="absolute top-3 right-3 bg-ink text-snow text-[10px] uppercase tracking-[0.15em] px-2 py-1">
              Sale
            </span>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              onQuickAdd?.(product)
            }}
            className="absolute bottom-0 left-0 right-0 bg-ink text-snow py-3 text-xs uppercase tracking-[0.2em] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out opacity-0 group-hover:opacity-100"
          >
            Quick Add
          </button>
        </div>

        <div className="space-y-1">
          <h3 className="text-sm font-medium tracking-wide group-hover:opacity-60 transition-opacity">
            {product.name}
          </h3>
          <p className="text-xs text-stone uppercase tracking-wider">{product.category}</p>
          <div className="flex items-center gap-2 pt-1">
            <span className="text-sm">{formatPrice(product.price)}</span>
            {hasSale && (
              <span className="text-sm text-stone line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>

      <button
        type="button"
        className="absolute top-3 right-3 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 md:opacity-0"
        aria-label="Add to wishlist"
        onClick={(e) => e.preventDefault()}
      >
        <Heart className="w-4 h-4" />
      </button>
    </article>
  )
}
