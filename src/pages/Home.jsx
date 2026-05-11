import { useState, useEffect } from 'react'

const Home = () => {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to SonaShop</h1>
          <p>Your one-stop destination for amazing products</p>
          {user ? (
            <div className="welcome-message">
              <h2>Hello, {user.name}! 👋</h2>
              <p>Ready to explore our collection?</p>
            </div>
          ) : (
            <div className="cta-buttons">
              <a href="/register" className="cta-btn primary">Get Started</a>
              <a href="/login" className="cta-btn secondary">Login</a>
            </div>
          )}
        </div>
      </section>

      <section className="features">
        <h2>Why Choose ShopHub?</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">🛍️</div>
            <h3>Wide Selection</h3>
            <p>Discover thousands of products across various categories</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure Shopping</h3>
            <p>Your data and transactions are always protected</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3>Fast Delivery</h3>
            <p>Quick and reliable shipping to your doorstep</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💬</div>
            <h3>24/7 Support</h3>
            <p>Our customer service team is always here to help</p>
          </div>
        </div>
      </section>

      <section className="categories">
        <h2>Popular Categories</h2>
        <div className="category-grid">
          <div className="category-card">
            <h3>Electronics</h3>
            <p>Latest gadgets and devices</p>
          </div>
          <div className="category-card">
            <h3>Fashion</h3>
            <p>Trendy clothes and accessories</p>
          </div>
          <div className="category-card">
            <h3>Home & Garden</h3>
            <p>Everything for your living space</p>
          </div>
          <div className="category-card">
            <h3>Sports</h3>
            <p>Fitness equipment and gear</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
