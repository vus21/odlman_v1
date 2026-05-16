import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ShoppingBag, User, Search } from 'lucide-react'
import { useCart } from '../context/CartContext'
import SearchBar from './SearchBar'

const navLinks = [
  { to: '/shop', label: 'Shop' },
  { to: '/shop?category=outerwear', label: 'Outerwear' },
  { to: '/shop?category=tailoring', label: 'Tailoring' },
  { to: '/shop?category=knitwear', label: 'Knitwear' },
]

export default function Navbar({ onAuthOpen }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { itemCount, setIsDrawerOpen } = useCart()
  const location = useLocation()

  useEffect(() => {
    setMobileOpen(false)
    setSearchOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-snow/95 backdrop-blur-md border-b border-mist shadow-sm'
            : 'bg-snow border-b border-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <button
              type="button"
              className="md:hidden p-2 -ml-2"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link
              to="/"
              className="font-display text-2xl md:text-3xl tracking-[0.2em] font-medium absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0"
            >
              OLDMAN
            </Link>

            <div className="hidden md:flex items-center gap-8 ml-12">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `text-xs uppercase tracking-[0.15em] transition-colors duration-300 hover:text-stone ${
                      isActive ? 'text-ink' : 'text-stone'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            <div className="flex items-center gap-2 md:gap-4 ml-auto md:ml-0">
              <button
                type="button"
                className="p-2 hover:opacity-60 transition-opacity"
                onClick={() => setSearchOpen((v) => !v)}
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                type="button"
                className="p-2 hover:opacity-60 transition-opacity hidden sm:block"
                onClick={onAuthOpen}
                aria-label="Account"
              >
                <User className="w-5 h-5" />
              </button>
              <button
                type="button"
                className="p-2 hover:opacity-60 transition-opacity relative"
                onClick={() => setIsDrawerOpen(true)}
                aria-label={`Cart, ${itemCount} items`}
              >
                <ShoppingBag className="w-5 h-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-ink text-snow text-[10px] flex items-center justify-center rounded-full">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          <div
            className={`overflow-hidden transition-all duration-500 ease-out ${
              searchOpen ? 'max-h-20 pb-4 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <SearchBar compact />
          </div>
        </nav>
      </header>

      <div
        className={`fixed inset-0 z-[60] md:hidden transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <button
          type="button"
          className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu overlay"
        />
        <aside
          className={`absolute left-0 top-0 h-full w-[min(320px,85vw)] bg-snow shadow-2xl transition-transform duration-500 ease-out ${
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between p-6 border-b border-mist">
            <span className="font-display text-xl tracking-[0.15em]">MENU</span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="p-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-6 flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm uppercase tracking-[0.2em] hover:opacity-60 transition-opacity"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <hr className="border-mist" />
            <Link
              to="/account"
              className="text-sm uppercase tracking-[0.2em]"
              onClick={() => setMobileOpen(false)}
            >
              Account
            </Link>
            <Link
              to="/admin"
              className="text-sm uppercase tracking-[0.2em] text-stone"
              onClick={() => setMobileOpen(false)}
            >
              Admin
            </Link>
          </div>
        </aside>
      </div>
    </>
  )
}
