import { describe, expect, it } from 'vitest'
import { filterProducts, normalizeProduct } from './catalog'

describe('catalog data', () => {
  it('rejects malformed Firestore records instead of rendering broken products', () => {
    expect(
      normalizeProduct('bad', { title: '', price: 'oops', category: 'Face' }),
    ).toBeNull()
    expect(
      normalizeProduct('good', {
        title: 'Daily Serum',
        price: '24',
        category: 'FACE',
        img: '/serum.jpg',
      }),
    ).toMatchObject({
      id: 'good',
      title: 'Daily Serum',
      price: 24,
      category: 'face',
      img: '/serum.jpg',
    })
  })

  it('filters a mixed catalog without changing its order', () => {
    const items = [
      normalizeProduct('a', {
        title: 'Face cream',
        price: 20,
        category: 'Face',
      }),
      normalizeProduct('b', { title: 'Lip balm', price: 12, category: 'Lips' }),
      normalizeProduct('c', {
        title: 'Face mist',
        price: 18,
        category: 'FACE',
      }),
    ].filter((item): item is NonNullable<typeof item> => item !== null)
    expect(filterProducts(items, 'face').map((item) => item.id)).toEqual([
      'a',
      'c',
    ])
    expect(filterProducts(items, 'all')).toHaveLength(3)
  })
})
