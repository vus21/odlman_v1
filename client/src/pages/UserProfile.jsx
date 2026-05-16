import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Package, Heart, MapPin, Settings, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { fetchMyOrders } from '../api/orders'
import { getErrorMessage } from '../api/getErrorMessage'
import { formatPrice } from '../utils/formatPrice'

const menuItems = [
  { icon: Package, label: 'Orders', desc: 'Track and view order history' },
  { icon: Heart, label: 'Wishlist', desc: 'Saved items' },
  { icon: MapPin, label: 'Addresses', desc: 'Shipping and billing' },
  { icon: Settings, label: 'Settings', desc: 'Account preferences' },
]

function formatOrderDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function UserProfile() {
  const { user, isAuthenticated, loading, logout } = useAuth()
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [ordersLoading, setOrdersLoading] = useState(true)
  const [ordersError, setOrdersError] = useState(null)

  useEffect(() => {
    if (loading) return
    if (!isAuthenticated) {
      navigate('/auth', { replace: true })
      return
    }

    let cancelled = false

    const loadOrders = async () => {
      setOrdersLoading(true)
      setOrdersError(null)
      try {
        const list = await fetchMyOrders({ limit: 10 })
        if (!cancelled) setOrders(list)
      } catch (err) {
        if (!cancelled) {
          setOrdersError(getErrorMessage(err, 'Failed to load orders'))
        }
      } finally {
        if (!cancelled) setOrdersLoading(false)
      }
    }

    loadOrders()
    return () => {
      cancelled = true
    }
  }, [isAuthenticated, loading, navigate])

  if (loading || !user) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-24 text-center text-stone text-sm">
        Loading account…
      </div>
    )
  }

  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const memberSince = user.createdAt
    ? new Date(user.createdAt).getFullYear()
    : new Date().getFullYear()

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16">
      <div className="grid lg:grid-cols-4 gap-12">
        <aside className="lg:col-span-1">
          <div className="w-24 h-24 rounded-full bg-mist flex items-center justify-center font-display text-3xl mb-6">
            {initials}
          </div>
          <h1 className="font-display text-3xl mb-1">{user.name}</h1>
          <p className="text-sm text-stone mb-8">{user.email}</p>
          <p className="text-xs uppercase tracking-widest text-stone mb-4">
            Member since {memberSince}
          </p>
          <button
            type="button"
            onClick={() => {
              logout()
              navigate('/')
            }}
            className="flex items-center gap-2 text-sm text-stone hover:text-ink transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </aside>

        <div className="lg:col-span-3 space-y-8">
          <section>
            <h2 className="text-xs uppercase tracking-[0.2em] text-stone mb-6">Account</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {menuItems.map(({ icon: Icon, label, desc }) => (
                <button
                  key={label}
                  type="button"
                  className="text-left p-6 border border-mist hover:border-ink transition-all duration-300 group"
                >
                  <Icon className="w-5 h-5 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-medium mb-1">{label}</h3>
                  <p className="text-sm text-stone">{desc}</p>
                </button>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xs uppercase tracking-[0.2em] text-stone mb-6">Recent Orders</h2>
            {ordersError && (
              <p className="text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3 mb-4" role="alert">
                {ordersError}
              </p>
            )}
            {ordersLoading ? (
              <p className="text-sm text-stone">Loading orders…</p>
            ) : orders.length === 0 ? (
              <p className="text-sm text-stone">No orders yet.</p>
            ) : (
              <div className="border border-mist divide-y divide-mist">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="flex flex-wrap items-center justify-between gap-4 p-6 hover:bg-mist/20 transition-colors"
                  >
                    <div>
                      <p className="font-medium">{order.orderNumber}</p>
                      <p className="text-sm text-stone">{formatOrderDate(order.createdAt)}</p>
                    </div>
                    <p className="text-sm">{formatPrice(order.total)}</p>
                    <span className="text-xs uppercase tracking-widest px-3 py-1 bg-mist">
                      {order.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <Link
            to="/shop"
            className="inline-block text-xs uppercase tracking-[0.2em] border-b border-ink pb-1"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}
