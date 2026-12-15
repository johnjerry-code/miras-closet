export interface CartItem {
  key: string
  productId: string
  name: string
  price: number
  image: string
  size: string
  color: string
  quantity: number
}

export interface CartState {
  items: CartItem[]
}

export type CartAction =
  | { type: 'add'; item: Omit<CartItem, 'key' | 'quantity'>; quantity: number }
  | { type: 'remove'; key: string }
  | { type: 'increment'; key: string }
  | { type: 'decrement'; key: string }
  | { type: 'clear' }

export const cartItemKey = (productId: string, size: string, color: string) =>
  `${productId}__${size}__${color}`

export const initialCartState: CartState = { items: [] }

export const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'add': {
      const key = cartItemKey(action.item.productId, action.item.size, action.item.color)
      const existing = state.items.find((item) => item.key === key)
      if (existing) {
        return {
          items: state.items.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + action.quantity } : item,
          ),
        }
      }
      return {
        items: [...state.items, { ...action.item, key, quantity: action.quantity }],
      }
    }
    case 'remove':
      return { items: state.items.filter((item) => item.key !== action.key) }
    case 'increment':
      return {
        items: state.items.map((item) =>
          item.key === action.key ? { ...item, quantity: item.quantity + 1 } : item,
        ),
      }
    case 'decrement':
      return {
        items: state.items.map((item) =>
          item.key === action.key && item.quantity > 1
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        ),
      }
    case 'clear':
      return initialCartState
    default:
      return state
  }
}
