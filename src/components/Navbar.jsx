import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [cartItems, setCartItems] = useState(0)

  useEffect(() => {
    const user = localStorage.getItem('user')
    setIsLoggedIn(!!user)
    
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      const cart = JSON.parse(savedCart)
      const totalItems = cart.reduce((total, item) => total + (item.quantity || 1), 0)
      setCartItems(totalItems)
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('user')
    setIsLoggedIn(false)
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
           Sona Cosmetic
        </Link>
        
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/products" className="nav-link">Products</Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-link">About</Link>
          </li>
          <li className="nav-item">
            <Link to="/contact" className="nav-link">Contact</Link>
          </li>
        </ul>

        <div className="nav-auth">
          <Link to="/cart" className="cart-link">
            🛒 Cart
            {cartItems > 0 && <span className="cart-count">{cartItems}</span>}
          </Link>
          {isLoggedIn ? (
            <button onClick={handleLogout} className="nav-btn logout-btn">
              Logout
            </button>
          ) : (
            <>
              <Link to="/login" className="nav-btn login-btn">
                Login
              </Link>
              <Link to="/register" className="nav-btn register-btn">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
