import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CreditCard, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { useCart } from '../context/CartContext'

export function Checkout() {
  const { cart, totals, change, remove, clear } = useCart()
  const [complete, setComplete] = useState(false)
  return (
    <main className="checkout-page">
      <div className="checkout-inner">
        <div className="checkout-heading">
          <h1>Your Cart</h1>
          <span>
            <b>{totals.count}</b> {totals.count === 1 ? 'item' : 'items'}
          </span>
        </div>
        <div className="checkout-columns">
          <section className="checkout-cart" aria-label="Cart contents">
            {!cart.length ? (
              <div className="checkout-empty">
                <ShoppingBag size={32} strokeWidth={1.3} />
                <p>
                  {complete
                    ? 'Your demo order is complete.'
                    : 'Your cart is empty'}
                </p>
                <Link to="/All">Explore the collection</Link>
              </div>
            ) : (
              <>
                <div className="checkout-cart-items">
                  {cart.map(({ product, quantity }) => (
                    <article className="checkout-row" key={product.id}>
                      <img src={product.img} alt="" />
                      <div>
                        <h2>{product.title}</h2>
                        <p>${product.price.toFixed(2)} each</p>
                        <div className="checkout-quantity">
                          <button
                            type="button"
                            aria-label={`Remove one ${product.title}`}
                            onClick={() => change(product.id, -1)}
                          >
                            <Minus size={15} />
                          </button>
                          <span>{quantity}</span>
                          <button
                            type="button"
                            aria-label={`Add one ${product.title}`}
                            onClick={() => change(product.id, 1)}
                          >
                            <Plus size={15} />
                          </button>
                        </div>
                      </div>
                      <div className="checkout-row-end">
                        <strong>
                          ${(product.price * quantity).toFixed(2)}
                        </strong>
                        <button
                          type="button"
                          aria-label={`Remove ${product.title}`}
                          onClick={() => remove(product.id)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
                <div className="checkout-totals">
                  <p>
                    <span>Subtotal</span>
                    <span>${totals.subtotal.toFixed(2)}</span>
                  </p>
                  <p>
                    <span>Shipping</span>
                    <span>
                      {totals.shipping === 0
                        ? 'Free'
                        : `$${totals.shipping.toFixed(2)}`}
                    </span>
                  </p>
                  <p className="checkout-total">
                    <strong>Total</strong>
                    <strong>${totals.total.toFixed(2)}</strong>
                  </p>
                </div>
              </>
            )}
          </section>
          <section
            className="checkout-payment"
            aria-label="Demo payment preview"
          >
            <div className="checkout-payment-heading">
              <h2>Payment Details</h2>
              <CreditCard size={23} />
            </div>
            <p className="checkout-demo-label">
              Demo preview · no payment is processed
            </p>
            <div className="payment-preview">
              <label>
                NAME ON CARD
                <input disabled placeholder="Name on card" />
              </label>
              <label>
                CARD NUMBER
                <input disabled placeholder="•••• •••• •••• ••••" />
              </label>
              <div className="payment-preview-row">
                <label>
                  EXPIRY
                  <input disabled placeholder="MM/YY" />
                </label>
                <label>
                  CVV
                  <input disabled placeholder="•••" />
                </label>
              </div>
            </div>
            <button
              className="checkout-button"
              type="button"
              disabled={!cart.length}
              onClick={() => {
                clear()
                setComplete(true)
              }}
            >
              Complete demo order
            </button>
            <p className="checkout-fineprint">
              This portfolio demo does not collect card details, charge money,
              or place a real order.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
