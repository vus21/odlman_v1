import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

const inputClass =
  'w-full border-b border-mist bg-transparent py-3 text-sm focus:border-ink outline-none transition-colors'

export default function LoginRegister() {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ email: '', password: '', name: '' })
  const { login, register, actionLoading, error, setError } = useAuth()
  const { addToast } = useToast()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      if (mode === 'login') {
        await login({ email: form.email, password: form.password })
        addToast('Signed in successfully.')
      } else {
        await register({ name: form.name, email: form.email, password: form.password })
        addToast('Account created.')
      }
      navigate('/account')
    } catch {
      // error shown via context
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <Link to="/" className="font-display text-2xl tracking-[0.2em] block text-center mb-12">
          OLDMAN
        </Link>

        <div className="flex border-b border-mist mb-10">
          {['login', 'register'].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m)
                setError(null)
              }}
              className={`flex-1 py-3 text-xs uppercase tracking-[0.2em] transition-colors ${
                mode === m
                  ? 'border-b-2 border-ink -mb-px text-ink'
                  : 'text-stone hover:text-ink'
              }`}
            >
              {m === 'login' ? 'Sign In' : 'Register'}
            </button>
          ))}
        </div>

        {error && (
          <p className="text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3 mb-6" role="alert">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {mode === 'register' && (
            <div>
              <label className="text-xs uppercase tracking-widest text-stone block mb-2">
                Full Name
              </label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={inputClass}
              />
            </div>
          )}
          <div>
            <label className="text-xs uppercase tracking-widest text-stone block mb-2">
              Email
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-widest text-stone block mb-2">
              Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            disabled={actionLoading}
            className="w-full bg-ink text-snow py-4 text-xs uppercase tracking-[0.2em] hover:bg-charcoal transition-colors mt-4 disabled:opacity-50"
          >
            {actionLoading ? 'Please wait…' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-xs text-stone mt-8">
          <Link to="/shop" className="hover:text-ink transition-colors">
            Continue as guest
          </Link>
        </p>
      </div>
    </div>
  )
}
