import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { removeItem, updateQuantity } from './CartSlice.jsx'
import Header from './Header.jsx'

function CartItem() {
  const dispatch = useDispatch()
  const items = useSelector((state) => state.cart.items)

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalCost = items.reduce(
    (sum, item) => sum + item.cost * item.quantity,
    0,
  )

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }))
  }

  const handleDecrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }))
  }

  const handleRemove = (item) => {
    dispatch(removeItem(item.name))
  }

  const handleCheckout = () => {
    alert('Coming Soon!')
  }

  return (
    <div className="cart-page">
      <Header />
      <main className="cart-container">
        <section className="cart-summary">
          <h2>Your Cart</h2>
          <p>
            Total plants: <strong>{totalCount}</strong>
          </p>
          <p>
            Total cost: <strong>${totalCost.toFixed(2)}</strong>
          </p>
        </section>

        {items.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty.</p>
            <Link to="/products" className="btn btn-primary cursor-pointer">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map((item) => (
                <article key={item.name} className="cart-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-thumb"
                  />
                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <div className="unit-price">Unit price: ${item.cost}</div>
                    <div className="subtotal">
                      Subtotal: ${(item.cost * item.quantity).toFixed(2)}
                    </div>
                  </div>
                  <div className="cart-item-controls">
                    <div className="qty-controls">
                      <button
                        type="button"
                        className="qty-btn cursor-pointer"
                        onClick={() => handleDecrement(item)}
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        −
                      </button>
                      <span className="qty-value">{item.quantity}</span>
                      <button
                        type="button"
                        className="qty-btn cursor-pointer"
                        onClick={() => handleIncrement(item)}
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="delete-btn cursor-pointer"
                      onClick={() => handleRemove(item)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="cart-actions">
              <Link to="/products" className="btn btn-secondary cursor-pointer">
                Continue Shopping
              </Link>
              <button
                type="button"
                className="btn btn-primary cursor-pointer"
                onClick={handleCheckout}
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  )
}

export default CartItem
