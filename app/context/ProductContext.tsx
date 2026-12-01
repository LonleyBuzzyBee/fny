import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { demoProducts } from '../data/demoProducts'
import { firebaseEnabled } from '../lib/firebase'
import { subscribeProducts } from '../lib/products'
import type { Product } from '../types'

type ProductValue = {
  products: Product[]
  loading: boolean
  error: string
  demo: boolean
}
const ProductContext = createContext<ProductValue | null>(null)

export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(
    firebaseEnabled ? [] : demoProducts,
  )
  const [loading, setLoading] = useState(firebaseEnabled)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!firebaseEnabled) return
    return subscribeProducts(
      (items) => {
        setProducts(items)
        setError('')
        setLoading(false)
      },
      (message) => {
        setError(`Products could not load. ${message}`)
        setLoading(false)
      },
    )
  }, [])

  return (
    <ProductContext.Provider
      value={{ products, loading, error, demo: !firebaseEnabled }}
    >
      {children}
    </ProductContext.Provider>
  )
}

export function useProducts(): ProductValue {
  const context = useContext(ProductContext)
  if (!context) throw new Error('ProductProvider is missing.')
  return context
}
