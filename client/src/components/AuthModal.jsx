import { useState } from 'react'
import { Link } from 'react-router-dom'
import { X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

const inputClass =
  'w-full border-b border-mist bg-transparent py-3 text-sm focus:border-ink outline-none transition-colors placeholder:text-stone'

export default function AuthModal({ isOpen, onClose }) {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ email: '', password: '', name: '' })
  const { login, register, actionLoading, error, setError } = useAuth()
  const { addToast } = useToast()

  if (!isOpen) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      if (mode === 'login') {
        await login({ email: form.email, password: form.password })
        addToast('Welcome back to OLDMAN.')
      } else {
        await register({ name: form.name, email: form.email, password: form.password })
        addToast('Account created successfully.')
      }
      onClose()
    } catch {
      // error via context
    }
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close"
      />
      <div
        className="relative bg-snow w-full max-w-md p-8 md:p-10 shadow-2xl animate-fade-in"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:opacity-60 transition-opacity"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 id="auth-title" className="font-display text-3xl mb-2">
          {mode === 'login' ? 'Sign In' : 'Create Account'}
        </h2>
        <p className="text-sm text-stone mb-8">
          {mode === 'login'
            ? 'Access your orders and wishlist.'
            : 'Join OLDMAN for exclusive access.'}
        </p>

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
            className="w-full bg-ink text-snow py-4 text-xs uppercase tracking-[0.2em] hover:bg-charcoal transition-colors disabled:opacity-50"
          >
            {actionLoading ? 'Please wait…' : mode === 'login' ? 'Sign In' : 'Register'}
          </button>
        </form>

        <p className="text-sm text-center mt-6 text-stone">
          {mode === 'login' ? (
            <>
              New to OLDMAN?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('register')
                  setError(null)
                }}
                className="text-ink underline underline-offset-4"
              >
                Create account
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('login')
                  setError(null)
                }}
                className="text-ink underline underline-offset-4"
              >
                Sign in
              </button>
            </>
          )}
        </p>

        <Link
          to="/auth"
          onClick={onClose}
          className="block text-center text-xs uppercase tracking-widest mt-4 text-stone hover:text-ink transition-colors"
        >
          Go to full auth page
        </Link>
      </div>
    </div>
  )
}
