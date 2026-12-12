import type { Category } from './categories'

export type Product = {
  id: string
  name: string
  category: Category
  description: string
  price: number
  salePrice?: number
  images: string[]
  sizes: string[]
  colors: string[]
  featured: boolean
  dateAdded: string
}
