export const categories = ['dresses', 'bags', 'heels', 'jewelry', 'mens-casual'] as const

export type Category = (typeof categories)[number]

export const categoryLabels: Record<Category, string> = {
  dresses: 'Dresses',
  bags: 'Bags',
  heels: 'Heels',
  jewelry: 'Jewelry',
  'mens-casual': "Men's Casual",
}

export const categoryDescriptions: Record<Category, string> = {
  dresses: 'Silhouettes chosen for celebrations, evenings out and everything in between.',
  bags: 'Polished pieces that carry your essentials and lift every outfit.',
  heels: 'Statement soles for days that deserve an entrance.',
  jewelry: 'Finishing touches with a little extra shine.',
  'mens-casual': 'Easy, comfortable pieces for relaxed everyday style.',
}
