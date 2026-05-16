import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/formatPrice'

export default function Cart() {
  const { items, subtotal, removeItem, updateQuantity, clearCart, loading, error } = useCart()
  const shipping = subtotal > 200 ? 0 : 12

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-24 text-center">
        <h1 className="font-display text-4xl md:text-5xl mb-4">Your Bag</h1>
        <p className="text-stone mb-10">Your bag is currently empty.</p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-ink text-snow px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-charcoal transition-colors"
        >
          Continue Shopping
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16">
      <div className="flex items-center justify-between mb-12">
        <h1 className="font-display text-4xl md:text-5xl">Your Bag</h1>
        <button
          type="button"
          onClick={clearCart}
          disabled={loading}
          className="text-xs uppercase tracking-widest text-stone hover:text-ink transition-colors disabled:opacity-50"
        >
          Clear All
        </button>
      </div>

      {error && (
        <p className="text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3 mb-8" role="alert">
          {error}
        </p>
      )}

      {loading && (
        <p className="text-sm text-stone mb-8">Updating bag…</p>
      )}

      <div className="grid lg:grid-cols-3 gap-12">
        <ul className="lg:col-span-2 space-y-8">
          {items.map((item) => (
            <li
              key={item.key}
              className="flex gap-6 pb-8 border-b border-mist last:border-0"
            >
              <Link
                to={`/product/${item.product.id}`}
                className="w-32 md:w-40 aspect-[3/4] bg-mist overflow-hidden shrink-0"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </Link>
              <div className="flex-1 flex flex-col">
                <Link
                  to={`/product/${item.product.id}`}
                  className="font-medium hover:opacity-60 transition-opacity"
                >
                  {item.product.name}
                </Link>
                <p className="text-sm text-stone mt-1">
                  {item.color} / {item.size}
                </p>
                <p className="text-sm mt-3">{formatPrice(item.product.price)}</p>

                <div className="flex items-center justify-between mt-auto pt-6">
                  <div className="flex items-center border border-mist">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, item.quantity - 1)}
                      className="p-2 hover:bg-mist/50"
                      aria-label="Decrease"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center text-sm">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, item.quantity + 1)}
                      className="p-2 hover:bg-mist/50"
                      aria-label="Increase"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.key)}
                    className="text-stone hover:text-ink p-2"
                    aria-label="Remove"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <p className="hidden md:block text-sm font-medium">
                {formatPrice(item.product.price * item.quantity)}
              </p>
            </li>
          ))}
        </ul>

        <aside className="lg:sticky lg:top-28 h-fit bg-mist/20 p-8 space-y-6">
          <h2 className="text-xs uppercase tracking-[0.2em]">Order Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-stone">Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone">Shipping</span>
              <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between font-medium text-base pt-3 border-t border-mist">
              <span>Total</span>
              <span>{formatPrice(subtotal + shipping)}</span>
            </div>
          </div>
          <Link
            to="/checkout"
            className="block w-full bg-ink text-snow text-center py-4 text-xs uppercase tracking-[0.2em] hover:bg-charcoal transition-colors"
          >
            Proceed to Checkout
          </Link>
        </aside>
      </div>
    </div>
  )
}
