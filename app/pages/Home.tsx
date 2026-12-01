import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { ProductCard } from '../components/ProductCard'
import { useProducts } from '../context/ProductContext'

const asset = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`

export function Home() {
  const { products, loading, error, demo } = useProducts()
  const featured = products.slice(0, 4)
  return (
    <main>
      <section className="home-hero">
        <div className="hero-copy">
          <span className="hero-rule" aria-hidden="true" />
          <h1>
            Make space for
            <br />
            <em>yourself.</em>
          </h1>
          <p>
            Considered skincare for the small rituals that make a day feel like
            yours.
          </p>
          <Link className="button button-dark" to="/All">
            Explore the collection <ArrowRight size={18} />
          </Link>
          <span className="hero-small">
            Face, body, lips. Your routine, your pace.
          </span>
        </div>
        <div className="hero-image">
          <img
            src={asset('girlLeaf.jpg')}
            alt="A skincare moment with a large green leaf"
          />
        </div>
        <div className="hero-side-text">
          FRESH NEW YOU &nbsp; / &nbsp; EVERYDAY CARE
        </div>
      </section>

      {demo && (
        <p className="demo-strip">
          Portfolio preview: product names and prices are illustrative. Sign-in
          and admin tools connect when Firebase is configured.
        </p>
      )}

      <section className="shop-intro content-width">
        <div>
          <h2>A routine that feels like you.</h2>
          <p>
            Find the pieces that fit your morning, evening, and everything
            between.
          </p>
        </div>
        <Link to="/All" className="inline-link">
          Shop everything <ArrowRight size={18} />
        </Link>
      </section>

      <section
        className="category-grid content-width"
        aria-label="Shop by category"
      >
        <Link className="category-tile" to="/Face">
          <img src={asset('blankDropper.jpg')} alt="Skincare dropper" />
          <span>01 &nbsp; / &nbsp; FACE</span>
          <strong>
            Take a closer look <ArrowRight size={20} />
          </strong>
        </Link>
        <Link className="category-tile" to="/Body">
          <img src={asset('lotion.jpg')} alt="Body lotion" />
          <span>02 &nbsp; / &nbsp; BODY</span>
          <strong>
            A little more care <ArrowRight size={20} />
          </strong>
        </Link>
        <Link className="category-tile" to="/Lips">
          <img src={asset('LipBalm.jpg')} alt="Lip balm" />
          <span>03 &nbsp; / &nbsp; LIPS</span>
          <strong>
            Keep it close <ArrowRight size={20} />
          </strong>
        </Link>
      </section>

      <section className="featured-section content-width">
        <div className="section-heading">
          <div>
            <h2>On the shelf</h2>
            <p>Easy starting points for your routine.</p>
          </div>
          <Link className="inline-link" to="/All">
            View all products <ArrowRight size={18} />
          </Link>
        </div>
        {loading ? (
          <p className="state-message">Loading products…</p>
        ) : error ? (
          <p className="state-message error" role="alert">
            {error}
          </p>
        ) : featured.length ? (
          <div className="product-grid">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="state-message">No products have been added yet.</p>
        )}
      </section>

      <section className="closing-banner">
        <div className="content-width">
          <span>THE FNY WAY</span>
          <p>Good routines leave room for real life.</p>
          <Link to="/All">
            Find your next step <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  )
}
