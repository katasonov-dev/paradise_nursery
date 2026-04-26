import { Routes, Route, Link } from 'react-router-dom'
import ProductList from './ProductList.jsx'
import CartItem from './CartItem.jsx'
import AboutUs from './AboutUs.jsx'
import './App.css'

function Landing() {
  return (
    <div className="landing">
      <div className="landing-overlay">
        <div className="landing-content">
          <h1 className="company-name">Paradise Nursery</h1>
          <AboutUs />
          <Link to="/products" className="get-started-btn">
            Get Started
          </Link>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/products" element={<ProductList />} />
      <Route path="/cart" element={<CartItem />} />
    </Routes>
  )
}

export default App
