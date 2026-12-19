import { useEffect, useMemo, useReducer, type ReactNode } from 'react'
import { getAllProducts } from '../../data/products'
import { cartReducer, initialCartState, reconcileCartState, type CartState } from './cart'
import { CartContext } from './cartContext'

const STORAGE_KEY = 'miras-closet-cart'
const CART_EXPIRY_MS = 3 * 60 * 1000

interface StoredCart {
  state: CartState
  updatedAt: number
}

const isExpired = (updatedAt: number) => Date.now() - updatedAt > CART_EXPIRY_MS

const loadState = (): CartState => {
  if (typeof window === 'undefined') return initialCartState
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return initialCartState
    const parsed = JSON.parse(raw) as unknown
    if (!parsed || typeof parsed !== 'object') return initialCartState

    const record = parsed as { state?: unknown; updatedAt?: unknown; items?: unknown }
    const updatedAt = typeof record.updatedAt === 'number' ? record.updatedAt : null
    if (updatedAt !== null && isExpired(updatedAt)) {
      window.localStorage.removeItem(STORAGE_KEY)
      return initialCartState
    }

    const cartState = record.state ?? parsed
    return reconcileCartState(cartState, getAllProducts())
  } catch {
    return initialCartState
  }
}

interface CartProviderProps {
  children: ReactNode
}

export const CartProvider = ({ children }: CartProviderProps) => {
  const [state, dispatch] = useReducer(cartReducer, initialCartState, loadState)

  useEffect(() => {
    if (state.items.length === 0) {
      window.localStorage.removeItem(STORAGE_KEY)
      return
    }
    const payload: StoredCart = { state, updatedAt: Date.now() }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  }, [state])

  useEffect(() => {
    if (state.items.length === 0) return

    let updatedAt = Date.now()
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as { updatedAt?: unknown }
        if (typeof parsed.updatedAt === 'number') updatedAt = parsed.updatedAt
      }
    } catch {
      // fall back to a full expiry window
    }

    const remaining = Math.max(0, CART_EXPIRY_MS - (Date.now() - updatedAt))
    const timeoutId = window.setTimeout(() => {
      dispatch({ type: 'clear' })
    }, remaining)
    return () => window.clearTimeout(timeoutId)
  }, [state])

  const value = useMemo(
    () => ({
      state,
      dispatch,
      itemCount: state.items.reduce((total, item) => total + item.quantity, 0),
    }),
    [state],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
