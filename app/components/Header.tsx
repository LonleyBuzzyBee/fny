import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, ShoppingBag, UserRound, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

const links = [
  { to: '/All', label: 'Shop all' },
  { to: '/Body', label: 'Body' },
  { to: '/Face', label: 'Face' },
  { to: '/Lips', label: 'Lips' },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, isAdmin, signOut, enabled } = useAuth()
  const { totals } = useCart()
  const navigate = useNavigate()

  async function leaveAccount() {
    await signOut()
    navigate('/')
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="announcement">
        A little room for your routine <span aria-hidden="true">·</span> Fresh
        New You
      </div>
      <div className="header-inner">
        <Link className="wordmark" to="/" aria-label="Fresh New You home">
          <span>FNY</span>
          <small>SKINCARE</small>
        </Link>
        <nav
          className={menuOpen ? 'main-nav open' : 'main-nav'}
          aria-label="Main navigation"
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              {link.label}
            </NavLink>
          ))}
          {isAdmin && (
            <NavLink to="/Create" onClick={() => setMenuOpen(false)}>
              Add product
            </NavLink>
          )}
        </nav>
        <div className="header-actions">
          {user ? (
            <button
              className="account-link"
              onClick={leaveAccount}
              title={user.email || undefined}
            >
              <UserRound size={18} />
              <span>Sign out</span>
            </button>
          ) : (
            <Link className="account-link" to="/SignIn">
              <UserRound size={18} />
              <span>{enabled ? 'Sign in' : 'Demo account'}</span>
            </Link>
          )}
          <Link
            className="bag-link"
            to="/Checkout"
            aria-label={`Bag with ${totals.count} ${totals.count === 1 ? 'item' : 'items'}`}
          >
            <ShoppingBag size={19} />
            <span>Bag</span>
            <b>{totals.count}</b>
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>
    </header>
  )
}
