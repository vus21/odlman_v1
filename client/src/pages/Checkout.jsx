import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import CheckoutForm from '../components/CheckoutForm'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { createOrder } from '../api/orders'
import { getErrorMessage } from '../api/getErrorMessage'
import { formatPrice } from '../utils/formatPrice'

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart()
  const { isAuthenticated, loading: authLoading } = useAuth()
  const { addToast } = useToast()
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  if (authLoading) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center text-stone text-sm">
        Loading…
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-3xl mb-4">Sign in to checkout</h1>
        <p className="text-stone mb-8 text-sm">
          Your bag is saved locally. Sign in to place an order.
        </p>
        <Link
          to="/auth"
          className="inline-block bg-ink text-snow px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-charcoal transition-colors"
        >
          Sign In
        </Link>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-3xl mb-4">Nothing to checkout</h1>
        <Link to="/shop" className="text-sm uppercase tracking-widest underline">
          Continue shopping
        </Link>
      </div>
    )
  }

  const handleSubmit = async (formData) => {
    setSubmitting(true)
    setError(null)
    try {
      await createOrder({
        email: formData.email,
        firstName: formData.firstName,
        lastName: formData.lastName,
        address: formData.address,
        city: formData.city,
        zip: formData.zip,
        country: formData.country || 'United States',
      })
      await clearCart()
      addToast('Order placed successfully. Thank you.')
      navigate('/account')
    } catch (err) {
      setError(getErrorMessage(err, 'Could not place order'))
      addToast(getErrorMessage(err, 'Could not place order'), 'error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16">
      <h1 className="font-display text-4xl md:text-5xl mb-12">Checkout</h1>
      {error && (
        <p className="text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3 mb-8" role="alert">
          {error}
        </p>
      )}
      <div className="grid lg:grid-cols-2 gap-16">
        <CheckoutForm subtotal={subtotal} onSubmit={handleSubmit} submitting={submitting} />
        <aside className="lg:pt-16">
          <h2 className="text-xs uppercase tracking-[0.2em] text-stone mb-6">Your Order</h2>
          <ul className="space-y-6 mb-8">
            {items.map((item) => (
              <li key={item.key} className="flex gap-4">
                <img
                  src={item.product.image}
                  alt=""
                  className="w-16 aspect-[3/4] object-cover bg-mist"
                />
                <div className="flex-1 text-sm">
                  <p className="font-medium">{item.product.name}</p>
                  <p className="text-stone text-xs mt-1">
                    {item.color} / {item.size} × {item.quantity}
                  </p>
                </div>
                <p className="text-sm">{formatPrice(item.product.price * item.quantity)}</p>
              </li>
            ))}
          </ul>
          <p className="text-sm text-stone">
            Secure checkout. Your payment information is encrypted.
          </p>
        </aside>
      </div>
    </div>
  )
}
