import { Link } from 'react-router-dom'
import { Share2, Globe } from 'lucide-react'

const footerLinks = {
  Shop: [
    { label: 'New Arrivals', to: '/shop?sort=new' },
    { label: 'Outerwear', to: '/shop?category=outerwear' },
    { label: 'Tailoring', to: '/shop?category=tailoring' },
    { label: 'Accessories', to: '/shop?category=accessories' },
  ],
  Help: [
    { label: 'Shipping', to: '#' },
    { label: 'Returns', to: '#' },
    { label: 'Size Guide', to: '#' },
    { label: 'Contact', to: '#' },
  ],
  Company: [
    { label: 'About', to: '#' },
    { label: 'Careers', to: '#' },
    { label: 'Sustainability', to: '#' },
    { label: 'Stores', to: '#' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-ink text-snow mt-auto">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="font-display text-3xl tracking-[0.2em] block mb-6">
              OLDMAN
            </Link>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              Premium menswear for the modern gentleman. Timeless silhouettes, exceptional
              materials.
            </p>
            <div className="flex gap-4 mt-8">
              <a
                href="#"
                className="p-2 border border-white/20 hover:bg-white/10 transition-colors"
                aria-label="Instagram"
              >
                <Share2 className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="p-2 border border-white/20 hover:bg-white/10 transition-colors"
                aria-label="Facebook"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-xs uppercase tracking-[0.2em] mb-6 text-white/40">
                {title}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-white/70 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] mb-6 text-white/40">
              Newsletter
            </h3>
            <p className="text-sm text-white/60 mb-4">
              Be the first to know about new collections.
            </p>
            <form
              className="flex border border-white/20"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Email"
                className="flex-1 bg-transparent px-4 py-3 text-sm placeholder:text-white/40 focus:outline-none"
              />
              <button
                type="submit"
                className="px-5 py-3 bg-snow text-ink text-xs uppercase tracking-widest hover:bg-white/90 transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4 text-xs text-white/40 tracking-wide">
          <p>&copy; {new Date().getFullYear()} OLDMAN. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white/70 transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-white/70 transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-white/70 transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
