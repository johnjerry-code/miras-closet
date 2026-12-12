export const categories = ['dresses', 'bags', 'heels', 'jewelry'] as const

export type Category = (typeof categories)[number]
