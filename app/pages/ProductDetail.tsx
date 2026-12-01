import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Minus, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useProducts } from '../context/ProductContext'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { removeProduct } from '../lib/products'

export function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { products, loading, demo } = useProducts()
  const { add } = useCart()
  const { user, isAdmin } = useAuth()
  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')
  const product = products.find((item) => item.id === id)

  async function deleteItem() {
    if (
      !product ||
      !window.confirm(`Delete ${product.title}? This cannot be undone.`)
    )
      return
    try {
      await removeProduct(product.id, user)
      navigate('/All')
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : 'Could not delete this product.',
      )
    }
  }

  if (loading)
    return (
      <main className="content-width detail-page">
        <p className="state-message">Loading product…</p>
      </main>
    )
  if (!product)
    return (
      <main className="content-width detail-page">
        <h1>Product not found</h1>
        <Link className="inline-link" to="/All">
          <ArrowLeft size={17} /> Back to the collection
        </Link>
      </main>
    )

  return (
    <main className="content-width detail-page">
      <Link className="back-link" to="/All">
        <ArrowLeft size={17} /> Back to the collection
      </Link>
      <div className="detail-layout">
        <div className="detail-image">
          {product.img ? (
            <img src={product.img} alt={product.title} />
          ) : (
            <div className="photo-fallback">FNY</div>
          )}
        </div>
        <div className="detail-copy">
          <span className="detail-category">
            {product.category} / FNY skincare
          </span>
          <h1>{product.title}</h1>
          <p className="detail-price">${product.price.toFixed(2)}</p>
          <div className="detail-divider" />
          <p className="detail-description">
            {product.description ||
              'A simple addition to your everyday routine.'}
          </p>
          <div className="quantity-control">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            >
              <Minus size={17} />
            </button>
            <span>{quantity}</span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQuantity((value) => value + 1)}
            >
              <Plus size={17} />
            </button>
          </div>
          <button
            className="button button-dark detail-add"
            type="button"
            onClick={() => {
              for (let i = 0; i < quantity; i++) add(product)
              setMessage('Added to your bag.')
            }}
          >
            Add to bag <ArrowRight size={18} />
          </button>
          {message && (
            <p className="action-message" role="status">
              {message}
            </p>
          )}
          {demo && (
            <p className="detail-demo">
              Illustrative product for this portfolio demo.
            </p>
          )}
          {isAdmin && !demo && (
            <div className="admin-actions">
              <Link to={`/item/${product.id}/edit`}>Edit product</Link>
              <button type="button" onClick={deleteItem}>
                <Trash2 size={15} /> Delete product
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
