import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { addCartItem, cartTotals, changeCartQuantity } from '../lib/cart'
import type { CartItem, Product } from '../types'

const STORAGE_KEY = 'fny-cart-v1'

function readCart(): CartItem[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    if (!Array.isArray(data)) return []
    return data.filter((item): item is CartItem => {
      if (!item || typeof item !== 'object') return false
      const row = item as Partial<CartItem>
      return (
        typeof row.product?.id === 'string' &&
        typeof row.product.price === 'number' &&
        Number.isFinite(row.product.price) &&
        Number.isInteger(row.quantity) &&
        (row.quantity ?? 0) > 0
      )
    })
  } catch {
    return []
  }
}

type CartValue = {
  cart: CartItem[]
  totals: ReturnType<typeof cartTotals>
  add: (product: Product) => void
  change: (id: string, delta: number) => void
  remove: (id: string) => void
  clear: () => void
}

const CartContext = createContext<CartValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(readCart)
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  const value: CartValue = {
    cart,
    totals: cartTotals(cart),
    add: (product) => setCart((current) => addCartItem(current, product)),
    change: (id, delta) =>
      setCart((current) => changeCartQuantity(current, id, delta)),
    remove: (id) =>
      setCart((current) => current.filter((item) => item.product.id !== id)),
    clear: () => setCart([]),
  }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartValue {
  const context = useContext(CartContext)
  if (!context) throw new Error('CartProvider is missing.')
  return context
}
