import { useEffect, useMemo, useReducer, type ReactNode } from 'react'
import { cartReducer, initialCartState, type CartState } from './cart'
import { CartContext } from './cartContext'

const STORAGE_KEY = 'miras-closet-cart'

const loadState = (): CartState => {
  if (typeof window === 'undefined') return initialCartState
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return initialCartState
    const parsed = JSON.parse(raw) as CartState
    if (!parsed || !Array.isArray(parsed.items)) return initialCartState
    return parsed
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
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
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
