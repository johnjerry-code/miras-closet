import { describe, expect, it } from 'vitest'
import { categories } from './categories'
import type { Product } from './product'
import { getAllProducts, getByCategory, getById, search, sortProducts } from './products'

const effectivePrice = (product: Product) => product.salePrice ?? product.price

describe('getAllProducts', () => {
  it('returns a non-empty list of products with ids', () => {
    const products = getAllProducts()

    expect(products.length).toBeGreaterThan(0)
    expect(products.every((product) => product.id)).toBe(true)
  })

  it('returns a new array each time', () => {
    expect(getAllProducts()).not.toBe(getAllProducts())
  })
})

describe('getByCategory', () => {
  it.each([...categories])('returns only products in the %s category', (category) => {
    const products = getByCategory(category)

    expect(products.length).toBeGreaterThan(0)
    expect(products.every((product) => product.category === category)).toBe(true)
  })

  it('matches a filter over all products', () => {
    const expected = getAllProducts()
      .filter((product) => product.category === 'dresses')
      .map((product) => product.id)

    expect(getByCategory('dresses').map((product) => product.id)).toEqual(expected)
  })
})

describe('getById', () => {
  it('returns the matching product', () => {
    const product = getById('champagne-silk-slip-dress')

    expect(product).toBeDefined()
    expect(product?.name).toBe('Champagne Silk Slip Dress')
  })

  it('returns undefined for an unknown id', () => {
    expect(getById('does-not-exist')).toBeUndefined()
  })
})

describe('search', () => {
  it('matches names case-insensitively', () => {
    expect(search('EMERALD').map((product) => product.id)).toContain('emerald-leather-handbag')
  })

  it('matches colours', () => {
    expect(search('chocolate').map((product) => product.id)).toContain('cognac-leather-tote')
  })

  it('trims the query and returns all products when empty', () => {
    expect(search('   ').length).toBe(getAllProducts().length)
    expect(search('  silk  ').map((product) => product.id)).toEqual(
      search('silk').map((product) => product.id),
    )
  })

  it('returns an empty list when nothing matches', () => {
    expect(search('zzzzzz')).toEqual([])
  })
})

describe('sortProducts', () => {
  it('keeps original order for the all option without mutating the input', () => {
    const input = getAllProducts()
    const originalOrder = input.map((product) => product.id)

    const sorted = sortProducts(input, 'all')

    expect(sorted.map((product) => product.id)).toEqual(originalOrder)
    expect(sorted).not.toBe(input)
  })

  it('sorts by ascending effective price without mutating the input', () => {
    const input = getAllProducts()
    const originalOrder = input.map((product) => product.id)

    const sorted = sortProducts(input, 'price-asc')
    const prices = sorted.map(effectivePrice)

    expect(prices).toEqual([...prices].sort((a, b) => a - b))
    expect(input.map((product) => product.id)).toEqual(originalOrder)
    expect(sorted).not.toBe(input)
  })

  it('sorts by descending effective price', () => {
    const prices = sortProducts(getAllProducts(), 'price-desc').map(effectivePrice)

    expect(prices).toEqual([...prices].sort((a, b) => b - a))
  })

  it('sorts by newest dateAdded first', () => {
    const dates = sortProducts(getAllProducts(), 'newest').map((product) => product.dateAdded)

    expect(dates).toEqual([...dates].sort((a, b) => b.localeCompare(a)))
  })

  it('sorts any subset of products', () => {
    const sorted = sortProducts(getByCategory('dresses'), 'price-asc')
    const prices = sorted.map(effectivePrice)

    expect(sorted.every((product) => product.category === 'dresses')).toBe(true)
    expect(prices).toEqual([...prices].sort((a, b) => a - b))
  })
})
