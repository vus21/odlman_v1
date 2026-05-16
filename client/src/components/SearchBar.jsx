import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { useState } from 'react'

export default function SearchBar({ compact = false, className = '' }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/shop?q=${encodeURIComponent(query.trim())}`)
      setQuery('')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`relative ${compact ? 'w-full' : 'max-w-xl mx-auto'} ${className}`}
    >
      <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-stone" />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search products..."
        className={`w-full bg-transparent border-b border-mist focus:border-ink outline-none transition-colors pl-8 ${
          compact ? 'py-2 text-sm' : 'py-3 text-base'
        } placeholder:text-stone`}
        aria-label="Search products"
      />
    </form>
  )
}
