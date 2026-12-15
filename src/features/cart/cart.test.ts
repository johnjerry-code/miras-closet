import { describe, expect, it } from 'vitest'
import { cartReducer, initialCartState, reconcileCartState } from './cart'
import type { Product } from '../../data/product'

const baseItem = {
  productId: 'p1',
  name: 'Test Dress',
  price: 100,
  image: '/img.jpg',
  size: 'M',
  color: 'Red',
}

const products: Product[] = [
  {
    id: 'p1',
    name: 'Test Dress',
    category: 'dresses',
    description: 'desc',
    price: 120,
    salePrice: 100,
    images: ['/img-new.jpg'],
    sizes: ['S', 'M'],
    colors: ['Red', 'Blue'],
    featured: false,
    dateAdded: '2026-01-01',
  },
]

describe('cartReducer', () => {
  it('adds a new item', () => {
    const state = cartReducer(initialCartState, { type: 'add', item: baseItem, quantity: 2 })
    expect(state.items).toHaveLength(1)
    expect(state.items[0]).toMatchObject({ ...baseItem, quantity: 2, key: 'p1__M__Red' })
  })

  it('merges quantity for same variant', () => {
    const state1 = cartReducer(initialCartState, { type: 'add', item: baseItem, quantity: 1 })
    const state2 = cartReducer(state1, { type: 'add', item: baseItem, quantity: 2 })
    expect(state2.items).toHaveLength(1)
    expect(state2.items[0].quantity).toBe(3)
  })

  it('keeps different variants separate', () => {
    const state1 = cartReducer(initialCartState, { type: 'add', item: baseItem, quantity: 1 })
    const state2 = cartReducer(state1, {
      type: 'add',
      item: { ...baseItem, size: 'S' },
      quantity: 1,
    })
    expect(state2.items).toHaveLength(2)
  })

  it('increments and decrements quantity', () => {
    const state1 = cartReducer(initialCartState, { type: 'add', item: baseItem, quantity: 2 })
    const state2 = cartReducer(state1, { type: 'increment', key: 'p1__M__Red' })
    const state3 = cartReducer(state2, { type: 'decrement', key: 'p1__M__Red' })
    expect(state2.items[0].quantity).toBe(3)
    expect(state3.items[0].quantity).toBe(2)
  })

  it('does not decrement below 1 and removes item', () => {
    const state1 = cartReducer(initialCartState, { type: 'add', item: baseItem, quantity: 1 })
    const state2 = cartReducer(state1, { type: 'decrement', key: 'p1__M__Red' })
    const state3 = cartReducer(state1, { type: 'remove', key: 'p1__M__Red' })
    expect(state2.items[0].quantity).toBe(1)
    expect(state3.items).toHaveLength(0)
  })

  it('clears cart', () => {
    const state1 = cartReducer(initialCartState, { type: 'add', item: baseItem, quantity: 1 })
    const state2 = cartReducer(state1, { type: 'clear' })
    expect(state2.items).toEqual([])
  })
})

describe('cart totals', () => {
  it('calculates subtotal from line items', () => {
    const state = {
      items: [
        { ...baseItem, key: 'p1__M__Red', quantity: 2 },
        {
          ...baseItem,
          key: 'p2__S__Black',
          productId: 'p2',
          price: 50,
          quantity: 1,
          size: 'S',
          color: 'Black',
        },
      ],
    }
    const subtotal = state.items.reduce((total, item) => total + item.price * item.quantity, 0)
    expect(subtotal).toBe(250)
  })
})

describe('reconcileCartState', () => {
  it('drops removed products and refreshes price/image', () => {
    const state = reconcileCartState(
      {
        items: [
          { ...baseItem, key: 'p1__M__Red', quantity: 2, price: 999, image: '/old.jpg' },
          { ...baseItem, key: 'p-missing__M__Red', productId: 'missing', quantity: 1 },
        ],
      },
      products,
    )
    expect(state.items).toHaveLength(1)
    expect(state.items[0].price).toBe(100)
    expect(state.items[0].image).toBe('/img-new.jpg')
  })

  it('drops invalid variants and clamps quantity', () => {
    const state = reconcileCartState(
      {
        items: [
          { ...baseItem, key: 'bad', quantity: 200, size: 'XL' },
          { ...baseItem, key: 'p1__M__Red', quantity: 0 },
        ],
      },
      products,
    )
    expect(state.items).toHaveLength(1)
    expect(state.items[0].quantity).toBe(1)
  })

  it('returns empty state for invalid input', () => {
    expect(reconcileCartState(null, products)).toEqual(initialCartState)
    expect(reconcileCartState({ items: 'nope' }, products)).toEqual(initialCartState)
  })
})
