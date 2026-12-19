import { z } from 'zod'
import { categories } from './categories'

export const productSchema = z
  .object({
    id: z.number().int().positive(),
    name: z.string().min(1),
    category: z.enum(categories),
    description: z.string().min(1),
    price: z.number().positive(),
    salePrice: z.number().positive().optional(),
    images: z.array(z.string().min(1)).min(1),
    sizes: z.array(z.string().min(1)).min(1),
    colors: z.array(z.string().min(1)).min(1),
    featured: z.boolean(),
    dateAdded: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  })
  .refine((product) => product.salePrice === undefined || product.salePrice < product.price, {
    message: 'salePrice must be less than price',
    path: ['salePrice'],
  })

export const productsSchema = z
  .array(productSchema)
  .min(1)
  .refine((items) => new Set(items.map((item) => item.id)).size === items.length, {
    message: 'product ids must be unique',
  })
