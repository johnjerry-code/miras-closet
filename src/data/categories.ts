export const categories = ['dresses', 'bags', 'heels', 'jewelry'] as const

export type Category = (typeof categories)[number]

export const categoryLabels: Record<Category, string> = {
  dresses: 'Dresses',
  bags: 'Bags',
  heels: 'Heels',
  jewelry: 'Jewelry',
}
