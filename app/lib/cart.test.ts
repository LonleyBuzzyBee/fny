import { describe, expect, it } from 'vitest'
import { addCartItem, changeCartQuantity, cartTotals } from './cart'

const serum = {
  id: 'serum',
  title: 'Serum',
  price: 24,
  category: 'face' as const,
  img: '',
  description: '',
  rating: 0,
}

describe('cart math', () => {
  it('combines repeated products and computes the demo total', () => {
    const cart = addCartItem(addCartItem([], serum), serum)
    expect(cart[0].quantity).toBe(2)
    expect(cartTotals(cart)).toEqual({
      count: 2,
      subtotal: 48,
      shipping: 15,
      total: 63,
    })
  })

  it('removes a product when quantity reaches zero', () => {
    expect(
      changeCartQuantity([{ product: serum, quantity: 1 }], 'serum', -1),
    ).toEqual([])
  })
})
