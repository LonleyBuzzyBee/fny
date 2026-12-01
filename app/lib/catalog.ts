import type { Category, Product } from '../types'

const categories: Category[] = ['face', 'body', 'lips']

export function normalizeProduct(id: string, value: unknown): Product | null {
  if (!value || typeof value !== 'object') return null
  const record = value as Record<string, unknown>
  const title = typeof record.title === 'string' ? record.title.trim() : ''
  const price =
    typeof record.price === 'number' || typeof record.price === 'string'
      ? Number(record.price)
      : NaN
  if (!id || !title || !Number.isFinite(price) || price < 0) return null
  const category =
    typeof record.category === 'string'
      ? record.category.toLowerCase().trim()
      : ''
  const rating = Number(record.rating)
  return {
    id,
    title,
    price,
    category: categories.includes(category as Category)
      ? (category as Category)
      : 'other',
    description:
      typeof record.description === 'string' ? record.description.trim() : '',
    img: typeof record.img === 'string' ? record.img : '',
    rating: Number.isFinite(rating) ? Math.min(5, Math.max(0, rating)) : 0,
  }
}

export function filterProducts(
  products: Product[],
  category: Category | 'all',
): Product[] {
  return category === 'all'
    ? products
    : products.filter((product) => product.category === category)
}
