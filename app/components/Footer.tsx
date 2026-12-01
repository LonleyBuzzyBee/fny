import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <Link className="footer-brand" to="/">
            Fresh New You<span>®</span>
          </Link>
          <p>Thoughtful moments for your everyday routine.</p>
        </div>
        <nav aria-label="Footer navigation">
          <Link to="/All">Shop all</Link>
          <Link to="/Face">Face</Link>
          <Link to="/Body">Body</Link>
          <Link to="/Lips">Lips</Link>
        </nav>
        <p className="footer-note">
          Portfolio storefront demo. Products and prices are illustrative; no
          orders or payments are processed.
        </p>
      </div>
    </footer>
  )
}
