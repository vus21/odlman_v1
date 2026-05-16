import { X } from 'lucide-react'
import { categories } from '../constants/categories'
import { priceRanges } from '../constants/filters'

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'new', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
]

export default function FilterSidebar({
  filters,
  onChange,
  mobileOpen,
  onMobileClose,
}) {
  const update = (key, value) => onChange({ ...filters, [key]: value })

  const content = (
    <div className="space-y-10">
      <section>
        <h3 className="text-xs uppercase tracking-[0.2em] text-stone mb-4">Category</h3>
        <ul className="space-y-2">
          {categories.map((cat) => (
            <li key={cat.id}>
              <button
                type="button"
                onClick={() => update('category', cat.id)}
                className={`text-sm w-full text-left py-1 transition-colors ${
                  filters.category === cat.id
                    ? 'text-ink font-medium'
                    : 'text-stone hover:text-ink'
                }`}
              >
                {cat.label}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="text-xs uppercase tracking-[0.2em] text-stone mb-4">Sort By</h3>
        <ul className="space-y-2">
          {sortOptions.map((opt) => (
            <li key={opt.value}>
              <button
                type="button"
                onClick={() => update('sort', opt.value)}
                className={`text-sm w-full text-left py-1 transition-colors ${
                  filters.sort === opt.value
                    ? 'text-ink font-medium'
                    : 'text-stone hover:text-ink'
                }`}
              >
                {opt.label}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="text-xs uppercase tracking-[0.2em] text-stone mb-4">Price</h3>
        <ul className="space-y-2">
          {priceRanges.map((range) => (
            <li key={range.id}>
              <button
                type="button"
                onClick={() => update('priceRange', range.id)}
                className={`text-sm w-full text-left py-1 transition-colors ${
                  filters.priceRange === range.id
                    ? 'text-ink font-medium'
                    : 'text-stone hover:text-ink'
                }`}
              >
                {range.label}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="text-xs uppercase tracking-[0.2em] text-stone mb-4">Size</h3>
        <div className="flex flex-wrap gap-2">
          {['S', 'M', 'L', 'XL', '46', '48', '50'].map((size) => (
            <button
              key={size}
              type="button"
              onClick={() =>
                update(
                  'sizes',
                  filters.sizes.includes(size)
                    ? filters.sizes.filter((s) => s !== size)
                    : [...filters.sizes, size],
                )
              }
              className={`min-w-[40px] px-3 py-2 text-xs border transition-colors ${
                filters.sizes.includes(size)
                  ? 'border-ink bg-ink text-snow'
                  : 'border-mist hover:border-ink'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </section>
    </div>
  )

  return (
    <>
      <aside className="hidden lg:block w-56 shrink-0">{content}</aside>

      <div
        className={`lg:hidden fixed inset-0 z-[55] transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <button
          type="button"
          className="absolute inset-0 bg-ink/40"
          onClick={onMobileClose}
          aria-label="Close filters"
        />
        <aside
          className={`absolute right-0 top-0 h-full w-[min(320px,90vw)] bg-snow p-6 overflow-y-auto shadow-2xl transition-transform duration-500 ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xs uppercase tracking-[0.2em]">Filters</h2>
            <button type="button" onClick={onMobileClose} aria-label="Close">
              <X className="w-5 h-5" />
            </button>
          </div>
          {content}
        </aside>
      </div>
    </>
  )
}

