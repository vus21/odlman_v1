import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  TrendingUp,
  ShoppingBag,
  Users,
  DollarSign,
  ArrowUpRight,
  Package,
} from 'lucide-react'
import api from '../api/axiosClient'
import { fetchProducts } from '../api/products'
import { getErrorMessage } from '../api/getErrorMessage'
import { formatPrice } from '../utils/formatPrice'

export default function AdminDashboard() {
  const [products, setProducts] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        const [productList, statsRes] = await Promise.all([
          fetchProducts({ limit: 100 }),
          api.get('/orders/stats').catch(() => null),
        ])
        if (!cancelled) {
          setProducts(productList.products)
          if (statsRes?.data?.data) setStats(statsRes.data.data)
        }
      } catch (err) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Failed to load dashboard'))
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
  }, [])

  const lowStock = products.filter((p) => p.stock < 20)

  const statCards = stats
    ? [
        { label: 'Revenue', value: formatPrice(stats.revenue), icon: DollarSign },
        { label: 'Orders', value: String(stats.orders), icon: ShoppingBag },
        { label: 'Customers', value: String(stats.customers), icon: Users },
        { label: 'Low Stock', value: String(stats.lowStock), icon: TrendingUp },
      ]
    : [
        { label: 'Revenue', value: '—', icon: DollarSign },
        { label: 'Orders', value: '—', icon: ShoppingBag },
        { label: 'Customers', value: '—', icon: Users },
        { label: 'Products', value: loading ? '…' : String(products.length), icon: TrendingUp },
      ]

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-snow">
      <header className="border-b border-white/10 px-4 md:px-8 py-6 flex items-center justify-between">
        <div>
          <Link to="/" className="font-display text-2xl tracking-[0.2em]">
            OLDMAN
          </Link>
          <p className="text-xs text-white/40 uppercase tracking-widest mt-1">Admin</p>
        </div>
        <Link
          to="/"
          className="text-xs uppercase tracking-widest text-white/60 hover:text-white transition-colors"
        >
          View Store
        </Link>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <h1 className="font-display text-3xl md:text-4xl mb-10">Dashboard</h1>

        {error && (
          <p className="text-sm text-red-300 bg-red-900/30 border border-red-800 px-4 py-3 mb-8">
            {error}
            <span className="block text-white/50 mt-1 text-xs">
              Admin stats require an admin account. Product inventory loads from the public API.
            </span>
          </p>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {statCards.map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="bg-white/5 border border-white/10 p-6 hover:bg-white/[0.07] transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <Icon className="w-5 h-5 text-white/50" />
                <span className="text-xs text-emerald-400 flex items-center gap-1">
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
              <p className="text-2xl font-medium mb-1">{value}</p>
              <p className="text-xs text-white/40 uppercase tracking-widest">{label}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <section className="bg-white/5 border border-white/10 p-6">
            <h2 className="text-xs uppercase tracking-widest text-white/40 mb-6">
              Product Inventory
            </h2>
            {loading ? (
              <p className="text-sm text-white/40">Loading…</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-white/40 text-left border-b border-white/10">
                      <th className="pb-3 font-normal">Product</th>
                      <th className="pb-3 font-normal">Price</th>
                      <th className="pb-3 font-normal">Stock</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id} className="border-b border-white/5">
                        <td className="py-4 flex items-center gap-3">
                          <img
                            src={p.image}
                            alt=""
                            className="w-10 h-12 object-cover bg-white/10"
                          />
                          {p.name}
                        </td>
                        <td className="py-4">{formatPrice(p.price)}</td>
                        <td className={`py-4 ${p.stock < 20 ? 'text-amber-400' : ''}`}>
                          {p.stock}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section className="space-y-8">
            <div className="bg-white/5 border border-white/10 p-6">
              <h2 className="text-xs uppercase tracking-widest text-white/40 mb-6 flex items-center gap-2">
                <Package className="w-4 h-4" />
                Low Stock Alert
              </h2>
              {loading ? (
                <p className="text-sm text-white/40">Loading…</p>
              ) : (
                <ul className="space-y-4">
                  {lowStock.map((p) => (
                    <li
                      key={p.id}
                      className="flex justify-between items-center text-sm border-b border-white/5 pb-4 last:border-0 last:pb-0"
                    >
                      <span>{p.name}</span>
                      <span className="text-amber-400">{p.stock} left</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="bg-white/5 border border-white/10 p-6 h-48 flex items-center justify-center text-white/30 text-sm">
              Sales chart placeholder
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
