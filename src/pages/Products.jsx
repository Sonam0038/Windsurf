import { useState, useEffect } from 'react'

const Products = () => {
  const [cart, setCart] = useState([])

  useEffect(() => {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }, [])

  const saveCartToLocalStorage = (updatedCart) => {
    localStorage.setItem('cart', JSON.stringify(updatedCart))
    setCart(updatedCart)
  }

  const cosmeticProducts = [
    {
      id: 1,
      name: "Luxury Face Serum",
      description: "Advanced anti-aging serum with vitamin C and hyaluronic acid for radiant, youthful skin",
      price: 89.99,
      image: "https://images.unsplash.com/photo-1570172619644-dfd8ed536e39?w=300&h=300&fit=crop",
      category: "Skincare"
    },
    {
      id: 2,
      name: "Hydrating Moisturizer",
      description: "24-hour moisture lock with natural botanicals and SPF 30 protection",
      price: 45.99,
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300&h=300&fit=crop",
      category: "Skincare"
    },
    {
      id: 3,
      name: "Professional Mascara Set",
      description: "Volume and length mascara duo with waterproof formula for all-day wear",
      price: 32.99,
      image: "https://images.unsplash.com/photo-1596462502278-27d695538a50?w=300&h=300&fit=crop",
      category: "Makeup"
    },
    {
      id: 4,
      name: "Lipstick Collection",
      description: "Premium matte lipstick set with 6 stunning shades for any occasion",
      price: 58.99,
      image: "https://images.unsplash.com/photo-1586495777744-4413f9b5d2f7?w=300&h=300&fit=crop",
      category: "Makeup"
    },
    {
      id: 5,
      name: "Gentle Cleansing Oil",
      description: "Deep cleansing oil that removes makeup and impurities without stripping natural oils",
      price: 38.99,
      image: "https://images.unsplash.com/photo-1571781926291-c477bba886f1?w=300&h=300&fit=crop",
      category: "Skincare"
    },
    {
      id: 6,
      name: "Eye Shadow Palette",
      description: "12-color professional palette with matte and shimmer finishes for endless looks",
      price: 42.99,
      image: "https://images.unsplash.com/photo-1596462502278-27d695538a50?w=300&h=300&fit=crop",
      category: "Makeup"
    },
    {
      id: 7,
      name: "Face Primer",
      description: "Silky smooth primer that creates the perfect canvas for flawless makeup application",
      price: 35.99,
      image: "https://images.unsplash.com/photo-1596462502278-27d695538a50?w=300&h=300&fit=crop",
      category: "Makeup"
    },
    {
      id: 8,
      name: "Body Butter Cream",
      description: "Rich, nourishing body butter with shea butter and essential oils for soft skin",
      price: 28.99,
      image: "https://images.unsplash.com/photo-1570172619644-dfd8ed536e39?w=300&h=300&fit=crop",
      category: "Body Care"
    },
    {
      id: 9,
      name: "Anti-Aging Night Cream",
      description: "Retinol-enriched night cream that works while you sleep for rejuvenated morning skin",
      price: 67.99,
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300&h=300&fit=crop",
      category: "Skincare"
    },
    {
      id: 10,
      name: "Foundation Set",
      description: "Complete foundation set with multiple shades and applicator for perfect coverage",
      price: 52.99,
      image: "https://images.unsplash.com/photo-1596462502278-27d695538a50?w=300&h=300&fit=crop",
      category: "Makeup"
    },
    {
      id: 11,
      name: "Exfoliating Face Scrub",
      description: "Gentle exfoliating scrub with natural ingredients for smooth, glowing skin",
      price: 24.99,
      image: "https://images.unsplash.com/photo-1571781926291-c477bba886f1?w=300&h=300&fit=crop",
      category: "Skincare"
    },
    {
      id: 12,
      name: "Luxury Bath Bombs",
      description: "Set of 6 artisanal bath bombs with essential oils for a spa-like experience",
      price: 31.99,
      image: "https://images.unsplash.com/photo-1570172619644-dfd8ed536e39?w=300&h=300&fit=crop",
      category: "Body Care"
    }
  ]

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id)
    let updatedCart
    
    if (existingItem) {
      updatedCart = cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      )
    } else {
      updatedCart = [...cart, { ...product, quantity: 1 }]
    }
    
    saveCartToLocalStorage(updatedCart)
    alert(`${product.name} added to cart!`)
  }

  const categories = [...new Set(cosmeticProducts.map(product => product.category))]

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Beauty & Cosmetics</h1>
        <p>Discover our premium collection of beauty products</p>
      </div>

      <div className="category-filter">
        <button className="filter-btn active">All</button>
        {categories.map(category => (
          <button key={category} className="filter-btn">{category}</button>
        ))}
      </div>

      <div className="products-grid">
        {cosmeticProducts.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.image} alt={product.name} />
              <span className="product-category">{product.category}</span>
            </div>
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-description">{product.description}</p>
              <div className="product-footer">
                <span className="product-price">${product.price}</span>
                <button 
                  className="add-to-cart-btn"
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {cart.length > 0 && (
        <div className="cart-summary">
          <span>Cart: {cart.length} items</span>
        </div>
      )}
    </div>
  )
}

export default Products
