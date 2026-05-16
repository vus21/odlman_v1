import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import * as authApi from '../api/auth.js'
import { getErrorMessage } from '../api/getErrorMessage.js'

const TOKEN_KEY = 'oldman_token'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)
  const [error, setError] = useState(null)

  const persistSession = useCallback((token, userData) => {
    localStorage.setItem(TOKEN_KEY, token)
    setUser(userData)
    setError(null)
  }, [])

  const clearSession = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    setUser(null)
    setError(null)
  }, [])

  const loadUser = useCallback(async () => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (!token) {
      setUser(null)
      setLoading(false)
      return
    }

    try {
      const me = await authApi.getMe()
      setUser(me)
      setError(null)
    } catch {
      clearSession()
    } finally {
      setLoading(false)
    }
  }, [clearSession])

  useEffect(() => {
    loadUser()
  }, [loadUser])

  const login = useCallback(
    async (credentials) => {
      setActionLoading(true)
      setError(null)
      try {
        const { user: userData, token } = await authApi.login(credentials)
        persistSession(token, userData)
        return userData
      } catch (err) {
        const message = getErrorMessage(err, 'Login failed')
        setError(message)
        throw err
      } finally {
        setActionLoading(false)
      }
    },
    [persistSession],
  )

  const register = useCallback(
    async (payload) => {
      setActionLoading(true)
      setError(null)
      try {
        const { user: userData, token } = await authApi.register(payload)
        persistSession(token, userData)
        return userData
      } catch (err) {
        const message = getErrorMessage(err, 'Registration failed')
        setError(message)
        throw err
      } finally {
        setActionLoading(false)
      }
    },
    [persistSession],
  )

  const logout = useCallback(() => {
    clearSession()
  }, [clearSession])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      loading,
      actionLoading,
      error,
      setError,
      login,
      register,
      logout,
    }),
    [user, loading, actionLoading, error, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
