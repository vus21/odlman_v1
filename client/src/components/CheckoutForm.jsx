import { useState } from 'react'
import { formatPrice } from '../utils/formatPrice'

const inputClass =
  'w-full border-b border-mist bg-transparent py-3 text-sm focus:border-ink outline-none transition-colors placeholder:text-stone'

export default function CheckoutForm({ subtotal, onSubmit, submitting = false }) {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zip: '',
    country: 'United States',
    cardNumber: '',
    expiry: '',
    cvc: '',
  })

  const shipping = subtotal > 200 ? 0 : 12
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (step < 3) {
      setStep(step + 1)
    } else {
      onSubmit?.({ ...form, total })
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      <div className="flex gap-4 mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex-1">
            <div
              className={`h-0.5 transition-colors duration-300 ${
                step >= s ? 'bg-ink' : 'bg-mist'
              }`}
            />
            <p
              className={`text-[10px] uppercase tracking-widest mt-2 ${
                step >= s ? 'text-ink' : 'text-stone'
              }`}
            >
              {s === 1 ? 'Contact' : s === 2 ? 'Shipping' : 'Payment'}
            </p>
          </div>
        ))}
      </div>

      {step === 1 && (
        <fieldset className="space-y-6 animate-fade-in">
          <legend className="sr-only">Contact information</legend>
          <div>
            <label className="text-xs uppercase tracking-widest text-stone block mb-2">
              Email
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={update('email')}
              className={inputClass}
              placeholder="you@email.com"
            />
          </div>
        </fieldset>
      )}

      {step === 2 && (
        <fieldset className="space-y-6 animate-fade-in">
          <legend className="sr-only">Shipping address</legend>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="text-xs uppercase tracking-widest text-stone block mb-2">
                First Name
              </label>
              <input
                required
                value={form.firstName}
                onChange={update('firstName')}
                className={inputClass}
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-stone block mb-2">
                Last Name
              </label>
              <input
                required
                value={form.lastName}
                onChange={update('lastName')}
                className={inputClass}
              />
            </div>
          </div>
          <div>
            <label className="text-xs uppercase tracking-widest text-stone block mb-2">
              Address
            </label>
            <input
              required
              value={form.address}
              onChange={update('address')}
              className={inputClass}
            />
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="text-xs uppercase tracking-widest text-stone block mb-2">
                City
              </label>
              <input required value={form.city} onChange={update('city')} className={inputClass} />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-stone block mb-2">
                ZIP
              </label>
              <input required value={form.zip} onChange={update('zip')} className={inputClass} />
            </div>
          </div>
        </fieldset>
      )}

      {step === 3 && (
        <fieldset className="space-y-6 animate-fade-in">
          <legend className="sr-only">Payment</legend>
          <div className="p-6 bg-mist/30 border border-mist text-sm text-stone">
            Demo checkout — no real payment processed.
          </div>
          <div>
            <label className="text-xs uppercase tracking-widest text-stone block mb-2">
              Card Number
            </label>
            <input
              required
              value={form.cardNumber}
              onChange={update('cardNumber')}
              className={inputClass}
              placeholder="4242 4242 4242 4242"
            />
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="text-xs uppercase tracking-widest text-stone block mb-2">
                Expiry
              </label>
              <input
                required
                value={form.expiry}
                onChange={update('expiry')}
                className={inputClass}
                placeholder="MM/YY"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-stone block mb-2">
                CVC
              </label>
              <input
                required
                value={form.cvc}
                onChange={update('cvc')}
                className={inputClass}
                placeholder="123"
              />
            </div>
          </div>
        </fieldset>
      )}

      <div className="border-t border-mist pt-6 space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-stone">Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-stone">Shipping</span>
          <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-stone">Tax</span>
          <span>{formatPrice(tax)}</span>
        </div>
        <div className="flex justify-between font-medium text-base pt-2">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-ink text-snow py-4 text-xs uppercase tracking-[0.2em] hover:bg-charcoal transition-colors duration-300 disabled:opacity-50"
      >
        {submitting ? 'Placing order…' : step < 3 ? 'Continue' : 'Place Order'}
      </button>
    </form>
  )
}
