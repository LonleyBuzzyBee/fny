import type { CartItem, Product } from '../types'

export function addCartItem(cart: CartItem[], product: Product): CartItem[] {
  const existing = cart.find((item) => item.product.id === product.id)
  if (existing)
    return cart.map((item) =>
      item.product.id === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item,
    )
  return [...cart, { product, quantity: 1 }]
}

export function changeCartQuantity(
  cart: CartItem[],
  id: string,
  delta: number,
): CartItem[] {
  return cart
    .map((item) =>
      item.product.id === id
        ? { ...item, quantity: item.quantity + delta }
        : item,
    )
    .filter((item) => item.quantity > 0)
}

export function cartTotals(cart: CartItem[]) {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  )
  const shipping = subtotal === 0 || subtotal > 200 ? 0 : 15
  return { count, subtotal, shipping, total: subtotal + shipping }
}
