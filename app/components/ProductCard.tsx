import { Link } from 'react-router-dom'
import { ArrowUpRight, Plus } from 'lucide-react'
import { useCart } from '../context/CartContext'
import type { Product } from '../types'

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart()
  return (
    <article className="product-card">
      <Link
        className="product-photo"
        to={`/item/${product.id}`}
        aria-label={`View ${product.title}`}
      >
        {product.img ? (
          <img src={product.img} alt={product.title} loading="lazy" />
        ) : (
          <div className="photo-fallback">FNY</div>
        )}
        <span className="photo-arrow" aria-hidden="true">
          <ArrowUpRight size={19} />
        </span>
      </Link>
      <div className="product-meta">
        <span>{product.category}</span>
        {product.rating > 0 && (
          <span aria-label={`${product.rating} out of 5 stars`}>
            ★ {product.rating}
          </span>
        )}
      </div>
      <div className="product-info">
        <Link to={`/item/${product.id}`}>{product.title}</Link>
        <span>${product.price.toFixed(2)}</span>
      </div>
      <button className="text-add" type="button" onClick={() => add(product)}>
        <Plus size={15} /> Add to bag
      </button>
    </article>
  )
}
