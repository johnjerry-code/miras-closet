import { useEffect, useMemo, useReducer, type ReactNode } from 'react'
import { getAllProducts } from '../../data/products'
import { cartReducer, initialCartState, reconcileCartState, type CartState } from './cart'
import { CartContext } from './cartContext'

const STORAGE_KEY = 'miras-closet-cart'

const loadState = (): CartState => {
  if (typeof window === 'undefined') return initialCartState
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return initialCartState
    return reconcileCartState(JSON.parse(raw), getAllProducts())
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
