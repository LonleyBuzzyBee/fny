import type { Product } from '../types'

const asset = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`

// Illustrative products and prices for the portfolio demo, not items for sale.
export const demoProducts: Product[] = [
  {
    id: 'demo-cleanser',
    title: 'Everyday Cleanser',
    category: 'face',
    price: 24,
    img: asset('pinkMoisture.jpg'),
    rating: 5,
    description: 'A simple first step for a slower daily routine.',
  },
  {
    id: 'demo-serum',
    title: 'The Daily Serum',
    category: 'face',
    price: 32,
    img: asset('singlSpray.jpg'),
    rating: 5,
    description: 'A lightweight moment of care, morning or night.',
  },
  {
    id: 'demo-cream',
    title: 'Soft Skin Cream',
    category: 'body',
    price: 28,
    img: asset('lotion.jpg'),
    rating: 4,
    description: 'A little extra comfort after a shower.',
  },
  {
    id: 'demo-bath',
    title: 'Quiet Bath Set',
    category: 'body',
    price: 38,
    img: asset('soaps.jpg'),
    rating: 5,
    description: 'Make room for an unhurried evening.',
  },
  {
    id: 'demo-lip',
    title: 'Everyday Lip Balm',
    category: 'lips',
    price: 14,
    img: asset('LipBalm.jpg'),
    rating: 4,
    description: 'A small staple to keep close.',
  },
  {
    id: 'demo-lip-duo',
    title: 'Lip Care Duo',
    category: 'lips',
    price: 22,
    img: asset('LipBalm2.jpg'),
    rating: 5,
    description: 'Two easy additions to your routine.',
  },
]
