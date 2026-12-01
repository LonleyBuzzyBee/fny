import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard'
import { useProducts } from '../context/ProductContext'
import { filterProducts } from '../lib/catalog'
import type { Category } from '../types'

const labels = {
  all: 'All products',
  face: 'Face',
  body: 'Body',
  lips: 'Lips',
  other: 'Other',
}

export function Catalog({ category }: { category: Category | 'all' }) {
  const { products, loading, error, demo } = useProducts()
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('featured')
  const visible = useMemo(() => {
    const query = search.trim().toLowerCase()
    const matches = filterProducts(products, category).filter((product) =>
      `${product.title} ${product.description}`.toLowerCase().includes(query),
    )
    if (sort === 'low') return [...matches].sort((a, b) => a.price - b.price)
    if (sort === 'high') return [...matches].sort((a, b) => b.price - a.price)
    return matches
  }, [category, products, search, sort])

  return (
    <main className="catalog-page content-width">
      <div className="catalog-header">
        <div>
          <p className="breadcrumb">
            <Link to="/">Home</Link> / Shop
          </p>
          <h1>{labels[category]}</h1>
          <p>Care for the everyday. Choose where to begin.</p>
        </div>
        <div className="catalog-header-image">
          <img
            src={`${import.meta.env.BASE_URL}assets/productswleaf.jpg`}
            alt="Skincare products arranged with leaves"
          />
        </div>
      </div>
      {demo && (
        <p className="demo-note">
          Portfolio demo · Products and prices are illustrative.
        </p>
      )}
      <div className="catalog-tools">
        <nav aria-label="Product categories">
          {(['all', 'face', 'body', 'lips'] as const).map((value) => (
            <Link
              key={value}
              className={category === value ? 'selected' : ''}
              to={
                value === 'all'
                  ? '/All'
                  : `/${value[0].toUpperCase()}${value.slice(1)}`
              }
            >
              {labels[value]}
            </Link>
          ))}
        </nav>
        <div className="catalog-controls">
          <label className="search-field">
            <Search size={17} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products"
              aria-label="Search products"
            />
          </label>
          <label className="sort-field">
            <span>Sort</span>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </label>
        </div>
      </div>
      <p className="result-count">
        {loading
          ? 'Loading products…'
          : `${visible.length} ${visible.length === 1 ? 'product' : 'products'}`}
      </p>
      {error ? (
        <p className="state-message error" role="alert">
          {error}
        </p>
      ) : loading ? (
        <p className="state-message">Loading products…</p>
      ) : visible.length ? (
        <div className="product-grid catalog-grid">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>Nothing on this shelf yet.</h2>
          <p>Try another category or a different search.</p>
          <Link className="button button-dark" to="/All">
            Browse all products
          </Link>
        </div>
      )}
    </main>
  )
}
