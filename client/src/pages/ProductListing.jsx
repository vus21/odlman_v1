import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal } from 'lucide-react'
import ProductGrid from '../components/ProductGrid'
import FilterSidebar from '../components/FilterSidebar'
import SearchBar from '../components/SearchBar'
import { buildProductParams, fetchProducts } from '../api/products'
import { getErrorMessage } from '../api/getErrorMessage'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

const defaultFilters = {
  category: 'all',
  sort: 'featured',
  priceRange: 'all',
  sizes: [],
}

export default function ProductListing() {
  const [searchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filterOpen, setFilterOpen] = useState(false)
  const [filters, setFilters] = useState({
    ...defaultFilters,
    category: searchParams.get('category') || 'all',
    sort: searchParams.get('sort') || 'featured',
  })
  const { addItem } = useCart()
  const { addToast } = useToast()

  const searchQuery = searchParams.get('q') || ''

  useEffect(() => {
    setFilters((f) => ({
      ...f,
      category: searchParams.get('category') || f.category,
      sort: searchParams.get('sort') || f.sort,
    }))
  }, [searchParams])

  useEffect(() => {
    let cancelled = false

    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        const params = buildProductParams(filters, searchQuery)
        const { products: list } = await fetchProducts(params)
        if (!cancelled) setProducts(list)
      } catch (err) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Failed to load products'))
          setProducts([])
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [filters, searchQuery])

  const handleQuickAdd = async (product) => {
    try {
      await addItem(product)
      addToast(`${product.name} added to bag`)
    } catch {
      addToast('Could not add to bag', 'error')
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16">
      <header className="mb-10 md:mb-14">
        <p className="text-xs uppercase tracking-[0.3em] text-stone mb-3">Collection</p>
        <h1 className="font-display text-4xl md:text-6xl mb-8">Shop All</h1>
        <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
          <SearchBar className="flex-1 max-w-md" />
          <button
            type="button"
            onClick={() => setFilterOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] border border-mist px-5 py-3 hover:border-ink transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>
        </div>
        <p className="text-sm text-stone mt-6">
          {!loading && (
            <>
              {products.length} {products.length === 1 ? 'product' : 'products'}
              {searchQuery && ` for "${searchQuery}"`}
            </>
          )}
        </p>
      </header>

      {error && (
        <p className="text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3 mb-8" role="alert">
          {error}
        </p>
      )}

      <div className="flex gap-12">
        <FilterSidebar
          filters={filters}
          onChange={setFilters}
          mobileOpen={filterOpen}
          onMobileClose={() => setFilterOpen(false)}
        />
        <div className="flex-1 min-w-0">
          <ProductGrid
            products={products}
            loading={loading}
            onQuickAdd={handleQuickAdd}
          />
        </div>
      </div>
    </div>
  )
}
