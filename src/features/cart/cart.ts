import type { Product } from '../../data/product'

export interface CartItem {
  key: string
  productId: number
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

export const cartItemKey = (productId: number, size: string, color: string) =>
  `${productId}__${size}__${color}`

export const initialCartState: CartState = { items: [] }

const isCartItem = (value: unknown): value is CartItem => {
  if (!value || typeof value !== 'object') return false
  const item = value as Record<string, unknown>
  return (
    typeof item.key === 'string' &&
    typeof item.productId === 'number' &&
    Number.isInteger(item.productId) &&
    typeof item.name === 'string' &&
    typeof item.price === 'number' &&
    typeof item.image === 'string' &&
    typeof item.size === 'string' &&
    typeof item.color === 'string' &&
    typeof item.quantity === 'number'
  )
}

export const reconcileCartState = (state: unknown, products: Product[]): CartState => {
  if (!state || typeof state !== 'object') return initialCartState
  const items = (state as { items?: unknown }).items
  if (!Array.isArray(items)) return initialCartState

  const reconciled: CartItem[] = []

  for (const raw of items) {
    if (!isCartItem(raw)) continue
    const product = products.find((candidate) => candidate.id === raw.productId)
    if (!product) continue
    if (!product.sizes.includes(raw.size) || !product.colors.includes(raw.color)) continue

    const quantity = Math.max(1, Math.min(99, Math.floor(raw.quantity)))
    reconciled.push({
      key: cartItemKey(product.id, raw.size, raw.color),
      productId: product.id,
      name: product.name,
      price: product.salePrice ?? product.price,
      image: product.images[0] ?? raw.image,
      size: raw.size,
      color: raw.color,
      quantity,
    })
  }

  return { items: reconciled }
}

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
