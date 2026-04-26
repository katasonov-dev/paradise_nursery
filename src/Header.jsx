import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'

function Header() {
  const totalCount = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0),
  )

  return (
    <header className="app-header">
      <div className="brand">🌿 Paradise Nursery</div>
      <nav>
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/products">Plants</NavLink>
        <NavLink to="/cart" className="cart-link">
          <span className="cart-icon" aria-hidden="true">
            🛒
          </span>
          <span>Cart</span>
          <span className="cart-count" aria-label={`${totalCount} items in cart`}>
            {totalCount}
          </span>
        </NavLink>
      </nav>
    </header>
  )
}

export default Header
