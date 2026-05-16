import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import * as cartApi from '../api/cart.js'
import { getErrorMessage } from '../api/getErrorMessage.js'
import { useAuth } from './AuthContext.jsx'

const GUEST_CART_KEY = 'oldman_guest_cart'

const CartContext = createContext(null)

function loadGuestCart() {
  try {
    const raw = localStorage.getItem(GUEST_CART_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveGuestCart(items) {
  localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items))
}

function buildLocalItem(product, { size, color, quantity }) {
  const key = `${product.id}-${size}-${color}`
  return { key, product, size, color, quantity }
}

export function CartProvider({ children }) {
  const { isAuthenticated, loading: authLoading } = useAuth()
  const [items, setItems] = useState([])
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const syncFromApi = useCallback((cartData) => {
    setItems(cartData.items)
    setError(null)
  }, [])

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) return
    setLoading(true)
    try {
      const cartData = await cartApi.fetchCart()
      syncFromApi(cartData)
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load cart'))
    } finally {
      setLoading(false)
    }
  }, [isAuthenticated, syncFromApi])

  useEffect(() => {
    if (authLoading) return

    if (isAuthenticated) {
      refreshCart()
    } else {
      setItems(loadGuestCart())
      setError(null)
    }
  }, [isAuthenticated, authLoading, refreshCart])

  const mergeGuestCartToServer = useCallback(async () => {
    const guestItems = loadGuestCart()
    if (!guestItems.length) return

    for (const item of guestItems) {
      try {
        await cartApi.addCartItem({
          productId: item.product.id,
          size: item.size,
          color: item.color,
          quantity: item.quantity,
        })
      } catch {
        // skip items that fail (e.g. out of stock)
      }
    }
    localStorage.removeItem(GUEST_CART_KEY)
  }, [])

  useEffect(() => {
    if (!isAuthenticated || authLoading) return
    mergeGuestCartToServer().then(() => refreshCart())
  }, [isAuthenticated, authLoading, mergeGuestCartToServer, refreshCart])

  const addItem = useCallback(
    async (product, options = {}) => {
      const { size = product.sizes[0], color = product.colors[0], quantity = 1 } = options
      setIsDrawerOpen(true)
      setError(null)

      if (isAuthenticated) {
        setLoading(true)
        try {
          const cartData = await cartApi.addCartItem({
            productId: product.id,
            size,
            color,
            quantity,
          })
          syncFromApi(cartData)
        } catch (err) {
          setError(getErrorMessage(err, 'Could not add to bag'))
          throw err
        } finally {
          setLoading(false)
        }
        return
      }

      const key = `${product.id}-${size}-${color}`
      setItems((prev) => {
        const existing = prev.find((i) => i.key === key)
        const next = existing
          ? prev.map((i) =>
              i.key === key ? { ...i, quantity: i.quantity + quantity } : i,
            )
          : [...prev, buildLocalItem(product, { size, color, quantity })]
        saveGuestCart(next)
        return next
      })
    },
    [isAuthenticated, syncFromApi],
  )

  const removeItem = useCallback(
    async (key) => {
      setError(null)
      const item = items.find((i) => i.key === key)
      if (!item) return

      if (isAuthenticated && item.cartItemId) {
        setLoading(true)
        try {
          const cartData = await cartApi.removeCartItem(item.cartItemId)
          syncFromApi(cartData)
        } catch (err) {
          setError(getErrorMessage(err, 'Could not remove item'))
        } finally {
          setLoading(false)
        }
        return
      }

      setItems((prev) => {
        const next = prev.filter((i) => i.key !== key)
        saveGuestCart(next)
        return next
      })
    },
    [items, isAuthenticated, syncFromApi],
  )

  const updateQuantity = useCallback(
    async (key, quantity) => {
      if (quantity < 1) return
      setError(null)
      const item = items.find((i) => i.key === key)
      if (!item) return

      if (isAuthenticated && item.cartItemId) {
        setLoading(true)
        try {
          const cartData = await cartApi.updateCartItem(item.cartItemId, quantity)
          syncFromApi(cartData)
        } catch (err) {
          setError(getErrorMessage(err, 'Could not update quantity'))
        } finally {
          setLoading(false)
        }
        return
      }

      setItems((prev) => {
        const next = prev.map((i) => (i.key === key ? { ...i, quantity } : i))
        saveGuestCart(next)
        return next
      })
    },
    [items, isAuthenticated, syncFromApi],
  )

  const clearCart = useCallback(async () => {
    setError(null)

    if (isAuthenticated) {
      setLoading(true)
      try {
        const cartData = await cartApi.clearCartApi()
        syncFromApi(cartData)
      } catch (err) {
        setError(getErrorMessage(err, 'Could not clear cart'))
      } finally {
        setLoading(false)
      }
      return
    }

    setItems([])
    localStorage.removeItem(GUEST_CART_KEY)
  }, [isAuthenticated, syncFromApi])

  const itemCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items],
  )

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    [items],
  )

  const value = useMemo(
    () => ({
      items,
      itemCount,
      subtotal,
      isDrawerOpen,
      setIsDrawerOpen,
      loading,
      error,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      refreshCart,
    }),
    [
      items,
      itemCount,
      subtotal,
      isDrawerOpen,
      loading,
      error,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      refreshCart,
    ],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
