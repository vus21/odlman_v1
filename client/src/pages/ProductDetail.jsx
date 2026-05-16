import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronRight, Minus, Plus } from 'lucide-react'
import { fetchProduct, fetchProducts, buildProductParams } from '../api/products'
import { getErrorMessage } from '../api/getErrorMessage'
import { formatPrice } from '../utils/formatPrice'
import ProductGrid from '../components/ProductGrid'
import { PageSkeleton } from '../components/LoadingSkeleton'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

export default function ProductDetail() {
  const { id } = useParams()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [product, setProduct] = useState(null)
  const [related, setRelated] = useState([])
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const { addItem } = useCart()
  const { addToast } = useToast()

  useEffect(() => {
    let cancelled = false

    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        const p = await fetchProduct(id)
        if (cancelled) return
        setProduct(p)
        setSelectedSize(p.sizes[0])
        setSelectedColor(p.colors[0])
        setActiveImage(0)

        const { products: relatedList } = await fetchProducts(
          buildProductParams({ category: p.category, sort: 'featured' }),
        )
        if (!cancelled) {
          setRelated(relatedList.filter((item) => item.id !== p.id).slice(0, 4))
        }
      } catch (err) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Failed to load product'))
          setProduct(null)
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [id])

  if (loading) return <PageSkeleton />

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-3xl mb-4">
          {error || 'Product not found'}
        </h1>
        <Link to="/shop" className="text-sm uppercase tracking-widest underline">
          Back to shop
        </Link>
      </div>
    )
  }

  const images = product.images?.length ? product.images : [product.image]
  const hasSale = product.originalPrice && product.originalPrice > product.price

  const handleAddToCart = async () => {
    try {
      await addItem(product, { size: selectedSize, color: selectedColor, quantity })
      addToast(`${product.name} added to bag`)
    } catch {
      addToast('Could not add to bag', 'error')
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
      <nav className="flex items-center gap-2 text-xs text-stone uppercase tracking-wider mb-8">
        <Link to="/" className="hover:text-ink transition-colors">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <Link to="/shop" className="hover:text-ink transition-colors">Shop</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
        <div className="space-y-4">
          <div className="aspect-[3/4] bg-mist overflow-hidden">
            <img
              src={images[activeImage]}
              alt={product.name}
              className="w-full h-full object-cover animate-fade-in"
            />
          </div>
          {images.length > 1 && (
            <div className="flex gap-3">
              {images.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={`w-20 aspect-[3/4] overflow-hidden border-2 transition-colors ${
                    activeImage === i ? 'border-ink' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:py-8">
          <p className="text-xs uppercase tracking-[0.2em] text-stone mb-2">{product.category}</p>
          <h1 className="font-display text-4xl md:text-5xl mb-4">{product.name}</h1>
          <div className="flex items-center gap-3 mb-8">
            <span className="text-xl">{formatPrice(product.price)}</span>
            {hasSale && (
              <span className="text-stone line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
          <p className="text-stone leading-relaxed mb-10">{product.description}</p>

          <div className="mb-8">
            <p className="text-xs uppercase tracking-widest text-stone mb-3">Color — {selectedColor}</p>
            <div className="flex gap-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  className={`px-4 py-2 text-xs border transition-colors ${
                    selectedColor === color
                      ? 'border-ink bg-ink text-snow'
                      : 'border-mist hover:border-ink'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <p className="text-xs uppercase tracking-widest text-stone mb-3">Size — {selectedSize}</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[48px] px-4 py-3 text-sm border transition-colors ${
                    selectedSize === size
                      ? 'border-ink bg-ink text-snow'
                      : 'border-mist hover:border-ink'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-6 mb-8">
            <p className="text-xs uppercase tracking-widest text-stone">Qty</p>
            <div className="flex items-center border border-mist">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-mist/50 transition-colors"
                aria-label="Decrease"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-12 text-center">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className="p-3 hover:bg-mist/50 transition-colors"
                aria-label="Increase"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className="w-full bg-ink text-snow py-4 text-xs uppercase tracking-[0.2em] hover:bg-charcoal transition-colors mb-4"
          >
            Add to Bag
          </button>
          <p className="text-xs text-stone text-center">
            Free shipping on orders over $200 · {product.stock} in stock
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24 md:mt-32">
          <h2 className="font-display text-3xl mb-10">You May Also Like</h2>
          <ProductGrid
            products={related}
            onQuickAdd={async (p) => {
              try {
                await addItem(p)
                addToast(`${p.name} added to bag`)
              } catch {
                addToast('Could not add to bag', 'error')
              }
            }}
          />
        </section>
      )}
    </div>
  )
}

