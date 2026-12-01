import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useProducts } from '../context/ProductContext'
import {
  saveProduct,
  uploadProductImage,
  type ProductDraft,
} from '../lib/products'
import type { Category } from '../types'

const empty: ProductDraft = {
  title: '',
  description: '',
  price: 0,
  category: 'face',
  img: '',
  rating: 0,
}

export function AdminProductForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, isAdmin, loading: authLoading, enabled } = useAuth()
  const { products, loading: productsLoading } = useProducts()
  const existing = products.find((product) => product.id === id)
  const [draft, setDraft] = useState<ProductDraft>(empty)
  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (existing)
      setDraft({
        title: existing.title,
        description: existing.description,
        price: existing.price,
        category: existing.category,
        img: existing.img,
        rating: existing.rating,
      })
  }, [existing])

  if (authLoading || productsLoading)
    return (
      <main className="content-width admin-page">
        <p className="state-message">Loading admin tools…</p>
      </main>
    )
  if (!enabled || !isAdmin)
    return (
      <main className="content-width admin-page">
        <h1>Admin access required</h1>
        <p>
          Sign in with an account that has the Firebase admin claim to manage
          products.
        </p>
        <Link className="button button-dark" to="/SignIn">
          Go to sign in
        </Link>
      </main>
    )
  if (id && !existing)
    return (
      <main className="content-width admin-page">
        <h1>Product not found</h1>
        <Link to="/All">Back to products</Link>
      </main>
    )

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      let img = draft.img
      if (file) img = await uploadProductImage(file, user)
      const savedId = await saveProduct({ ...draft, img }, user, id)
      navigate(`/item/${savedId}`)
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : 'Could not save this product.',
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="content-width admin-page">
      <Link className="back-link" to="/All">
        ← Back to collection
      </Link>
      <h1>{id ? 'Edit product' : 'Add a product'}</h1>
      <p>Changes save to the connected Firestore catalog.</p>
      <form className="admin-form" onSubmit={submit}>
        <label>
          Product name
          <input
            required
            value={draft.title}
            onChange={(event) =>
              setDraft((value) => ({ ...value, title: event.target.value }))
            }
          />
        </label>
        <label>
          Description
          <textarea
            rows={5}
            value={draft.description}
            onChange={(event) =>
              setDraft((value) => ({
                ...value,
                description: event.target.value,
              }))
            }
          />
        </label>
        <div className="admin-form-grid">
          <label>
            Price
            <input
              type="number"
              min="0"
              step="0.01"
              required
              value={draft.price}
              onChange={(event) =>
                setDraft((value) => ({
                  ...value,
                  price: Number(event.target.value),
                }))
              }
            />
          </label>
          <label>
            Category
            <select
              value={draft.category}
              onChange={(event) =>
                setDraft((value) => ({
                  ...value,
                  category: event.target.value as Category,
                }))
              }
            >
              <option value="face">Face</option>
              <option value="body">Body</option>
              <option value="lips">Lips</option>
              <option value="other">Other</option>
            </select>
          </label>
          <label>
            Rating
            <input
              type="number"
              min="0"
              max="5"
              step="1"
              value={draft.rating}
              onChange={(event) =>
                setDraft((value) => ({
                  ...value,
                  rating: Number(event.target.value),
                }))
              }
            />
          </label>
        </div>
        <label>
          Product image
          <input
            type="file"
            accept="image/*"
            onChange={(event) => setFile(event.target.files?.[0] || null)}
          />
        </label>
        {draft.img && (
          <img
            className="admin-preview"
            src={draft.img}
            alt="Current product"
          />
        )}
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <button className="button button-dark" disabled={busy}>
          {busy ? 'Saving…' : id ? 'Save changes' : 'Add product'}
        </button>
      </form>
    </main>
  )
}
