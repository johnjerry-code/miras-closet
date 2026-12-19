import type { Category } from './categories'
import type { Product } from './product'
import productsData from './products.json'

export type SortOption = 'all' | 'price-asc' | 'price-desc' | 'newest'

const products = productsData as unknown as Product[]

const effectivePrice = (product: Product) => product.salePrice ?? product.price

export function getAllProducts(): Product[] {
  return [...products]
}

export function getByCategory(category: Category): Product[] {
  return products.filter((product) => product.category === category)
}

export function getById(id: number | string): Product | undefined {
  const numericId = typeof id === 'number' ? id : Number(id)
  if (!Number.isInteger(numericId)) return undefined
  return products.find((product) => product.id === numericId)
}

export function search(query: string): Product[] {
  const term = query.trim().toLowerCase()
  if (!term) return getAllProducts()

  return products.filter((product) =>
    [product.name, product.description, product.category, ...product.colors]
      .join(' ')
      .toLowerCase()
      .includes(term),
  )
}

export function sortProducts(items: Product[], option: SortOption): Product[] {
  const sorted = [...items]

  switch (option) {
    case 'all':
      return sorted
    case 'price-asc':
      return sorted.sort((a, b) => effectivePrice(a) - effectivePrice(b))
    case 'price-desc':
      return sorted.sort((a, b) => effectivePrice(b) - effectivePrice(a))
    case 'newest':
      return sorted.sort((a, b) => b.dateAdded.localeCompare(a.dateAdded))
    default:
      return sorted
  }
}
