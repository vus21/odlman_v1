import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import HeroBanner from '../components/HeroBanner'
import ProductGrid from '../components/ProductGrid'
import { fetchFeaturedProducts } from '../api/products'
import { getErrorMessage } from '../api/getErrorMessage'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { addItem } = useCart()
  const { addToast } = useToast()

  useEffect(() => {
    let cancelled = false

    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        const list = await fetchFeaturedProducts(4)
        if (!cancelled) setProducts(list)
      } catch (err) {
        if (!cancelled) setError(getErrorMessage(err, 'Failed to load featured products'))
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  const handleQuickAdd = async (product) => {
    try {
      await addItem(product)
      addToast(`${product.name} added to bag`)
    } catch {
      addToast('Could not add to bag', 'error')
    }
  }

  return (
    <>
      <HeroBanner
        secondaryCta={{ label: 'New Arrivals', to: '/shop?sort=new' }}
      />

      <section className="max-w-7xl mx-auto px-4 md:px-8 py-20 md:py-28">
        <div className="flex items-end justify-between mb-12 md:mb-16">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-stone mb-3">Curated</p>
            <h2 className="font-display text-4xl md:text-5xl">Featured Pieces</h2>
          </div>
          <Link
            to="/shop"
            className="hidden md:inline-block text-xs uppercase tracking-[0.2em] border-b border-ink pb-1 hover:opacity-60 transition-opacity"
          >
            View All
          </Link>
        </div>
        {error && (
          <p className="text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3 mb-8" role="alert">
            {error}
          </p>
        )}
        <ProductGrid
          products={products}
          loading={loading}
          onQuickAdd={handleQuickAdd}
        />
      </section>

      <section className="grid md:grid-cols-2 gap-px bg-mist">
        <Link
          to="/shop?category=outerwear"
          className="group relative aspect-[4/5] md:aspect-auto md:min-h-[500px] overflow-hidden bg-charcoal"
        >
          <img
            src="https://images.unsplash.com/photo-1490572011505-4343aec9b0e2?w=1200&q=80"
            alt="Outerwear"
            className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
          <div className="absolute bottom-8 left-8 text-snow">
            <p className="text-xs uppercase tracking-[0.2em] mb-2 opacity-70">Collection</p>
            <h3 className="font-display text-3xl md:text-4xl">Outerwear</h3>
          </div>
        </Link>
        <Link
          to="/shop?category=tailoring"
          className="group relative aspect-[4/5] md:aspect-auto md:min-h-[500px] overflow-hidden bg-charcoal"
        >
          <img
            src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1200&q=80"
            alt="Tailoring"
            className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
          <div className="absolute bottom-8 left-8 text-snow">
            <p className="text-xs uppercase tracking-[0.2em] mb-2 opacity-70">Collection</p>
            <h3 className="font-display text-3xl md:text-4xl">Tailoring</h3>
          </div>
        </Link>
      </section>

      <section className="max-w-3xl mx-auto px-4 md:px-8 py-24 md:py-32 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-stone mb-6">Philosophy</p>
        <blockquote className="font-display text-2xl md:text-4xl leading-relaxed italic text-ink/90">
          &ldquo;Understated luxury for men who value craft over noise.&rdquo;
        </blockquote>
        <Link
          to="/shop"
          className="inline-block mt-10 text-xs uppercase tracking-[0.2em] bg-ink text-snow px-10 py-4 hover:bg-charcoal transition-colors"
        >
          Explore Collection
        </Link>
      </section>
    </>
  )
}
