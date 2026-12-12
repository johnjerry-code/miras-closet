export type Product = {
  id: string
  name: string
  category: string
  description: string
  price: number
  salePrice?: number
  images: string[]
  sizes: string[]
  colors: string[]
  featured: boolean
  dateAdded: string
}
