import { createContext } from 'react'
import type { CartAction, CartState } from './cart'

export interface CartContextValue {
  state: CartState
  dispatch: React.Dispatch<CartAction>
  itemCount: number
}

export const CartContext = createContext<CartContextValue | undefined>(undefined)
