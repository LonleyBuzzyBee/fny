export type Category = 'face' | 'body' | 'lips' | 'other'

export type Product = {
  id: string
  title: string
  description: string
  price: number
  category: Category
  img: string
  rating: number
}

export type CartItem = { product: Product; quantity: number }
