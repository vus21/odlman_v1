import { Link } from 'react-router-dom'
import { X, Minus, Plus, Trash2 } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/formatPrice'

export default function CartDrawer() {
  const {
    items,
    subtotal,
    isDrawerOpen,
    setIsDrawerOpen,
    removeItem,
    updateQuantity,
  } = useCart()

  return (
    <>
      <div
        className={`fixed inset-0 z-[70] bg-ink/40 backdrop-blur-sm transition-opacity duration-300 ${
          isDrawerOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsDrawerOpen(false)}
        aria-hidden={!isDrawerOpen}
      />

      <aside
        className={`fixed top-0 right-0 z-[75] h-full w-full max-w-md bg-snow shadow-2xl flex flex-col transition-transform duration-500 ease-out ${
          isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between p-6 border-b border-mist">
          <h2 className="font-display text-2xl tracking-wide">
            Bag ({items.reduce((s, i) => s + i.quantity, 0)})
          </h2>
          <button
            type="button"
            onClick={() => setIsDrawerOpen(false)}
            className="p-2 hover:opacity-60 transition-opacity"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <p className="text-stone text-sm mb-6">Your bag is empty</p>
              <Link
                to="/shop"
                onClick={() => setIsDrawerOpen(false)}
                className="text-xs uppercase tracking-[0.2em] border-b border-ink pb-1 hover:opacity-60 transition-opacity"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <ul className="space-y-8">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4">
                  <Link
                    to={`/product/${item.product.id}`}
                    onClick={() => setIsDrawerOpen(false)}
                    className="w-24 aspect-[3/4] bg-mist shrink-0 overflow-hidden"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${item.product.id}`}
                      onClick={() => setIsDrawerOpen(false)}
                      className="text-sm font-medium hover:opacity-60 transition-opacity block truncate"
                    >
                      {item.product.name}
                    </Link>
                    <p className="text-xs text-stone mt-1">
                      {item.color} / {item.size}
                    </p>
                    <p className="text-sm mt-2">{formatPrice(item.product.price)}</p>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-mist">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          className="p-2 hover:bg-mist/50 transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          className="p-2 hover:bg-mist/50 transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        className="p-2 text-stone hover:text-ink transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-mist space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-stone uppercase tracking-wider">Subtotal</span>
              <span className="font-medium">{formatPrice(subtotal)}</span>
            </div>
            <p className="text-xs text-stone">Shipping and taxes calculated at checkout.</p>
            <Link
              to="/checkout"
              onClick={() => setIsDrawerOpen(false)}
              className="block w-full bg-ink text-snow text-center py-4 text-xs uppercase tracking-[0.2em] hover:bg-charcoal transition-colors"
            >
              Checkout
            </Link>
            <Link
              to="/cart"
              onClick={() => setIsDrawerOpen(false)}
              className="block w-full text-center py-3 text-xs uppercase tracking-[0.2em] border border-mist hover:border-ink transition-colors"
            >
              View Bag
            </Link>
          </div>
        )}
      </aside>
    </>
  )
}
