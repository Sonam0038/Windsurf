import { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import CategoryFilters from '../components/CategoryFilters'

const ModernProducts = () => {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)

  // Dummy product data with ratings
  const allProducts = [
    {
      id: 1,
      name: "Luxury Face Serum",
      description: "Advanced anti-aging serum with vitamin C and hyaluronic acid for radiant, youthful skin",
      price: 89.99,
      originalPrice: 120.00,
      image: "https://images.unsplash.com/photo-1570172619644-dfd8ed536e39?w=400&h=400&fit=crop",
      category: "Skincare",
      rating: 4.5
    },
    {
      id: 2,
      name: "Hydrating Moisturizer",
      description: "24-hour moisture lock with natural botanicals and SPF 30 protection",
      price: 45.99,
      originalPrice: 65.00,
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop",
      category: "Skincare",
      rating: 4.8
    },
    {
      id: 3,
      name: "Professional Mascara Set",
      description: "Volume and length mascara duo with waterproof formula for all-day wear",
      price: 32.99,
      image: "https://images.unsplash.com/photo-1596462502278-27d695538a50?w=400&h=400&fit=crop",
      category: "Makeup",
      rating: 4.2
    },
    {
      id: 4,
      name: "Lipstick Collection",
      description: "Premium matte lipstick set with 6 stunning shades for any occasion",
      price: 58.99,
      originalPrice: 75.00,
      image: "https://images.unsplash.com/photo-1586495777744-4413f9b5d2f7?w=400&h=400&fit=crop",
      category: "Makeup",
      rating: 4.7
    },
    {
      id: 5,
      name: "Gentle Cleansing Oil",
      description: "Deep cleansing oil that removes makeup and impurities without stripping natural oils",
      price: 38.99,
      image: "https://images.unsplash.com/photo-1571781926291-c477bba886f1?w=400&h=400&fit=crop",
      category: "Skincare",
      rating: 4.3
    },
    {
      id: 6,
      name: "Eye Shadow Palette",
      description: "12-color professional palette with matte and shimmer finishes for endless looks",
      price: 42.99,
      originalPrice: 55.00,
      image: "https://images.unsplash.com/photo-1596462502278-27d695538a50?w=400&h=400&fit=crop",
      category: "Makeup",
      rating: 4.6
    },
    {
      id: 7,
      name: "Face Primer",
      description: "Silky smooth primer that creates the perfect canvas for flawless makeup application",
      price: 35.99,
      image: "https://images.unsplash.com/photo-1596462502278-27d695538a50?w=400&h=400&fit=crop",
      category: "Makeup",
      rating: 4.4
    },
    {
      id: 8,
      name: "Body Butter Cream",
      description: "Rich, nourishing body butter with shea butter and essential oils for soft skin",
      price: 28.99,
      originalPrice: 40.00,
      image: "https://images.unsplash.com/photo-1570172619644-dfd8ed536e39?w=400&h=400&fit=crop",
      category: "Body Care",
      rating: 4.9
    },
    {
      id: 9,
      name: "Anti-Aging Night Cream",
      description: "Retinol-enriched night cream that works while you sleep for rejuvenated morning skin",
      price: 67.99,
      originalPrice: 85.00,
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop",
      category: "Skincare",
      rating: 4.7
    },
    {
      id: 10,
      name: "Foundation Set",
      description: "Complete foundation set with multiple shades and applicator for perfect coverage",
      price: 52.99,
      originalPrice: 70.00,
      image: "https://images.unsplash.com/photo-1596462502278-27d695538a50?w=400&h=400&fit=crop",
      category: "Makeup",
      rating: 4.1
    },
    {
      id: 11,
      name: "Exfoliating Face Scrub",
      description: "Gentle exfoliating scrub with natural ingredients for smooth, glowing skin",
      price: 24.99,
      image: "https://images.unsplash.com/photo-1571781926291-c477bba886f1?w=400&h=400&fit=crop",
      category: "Skincare",
      rating: 4.0
    },
    {
      id: 12,
      name: "Luxury Bath Bombs",
      description: "Set of 6 artisanal bath bombs with essential oils for a spa-like experience",
      price: 31.99,
      originalPrice: 45.00,
      image: "https://images.unsplash.com/photo-1570172619644-dfd8ed536e39?w=400&h=400&fit=crop",
      category: "Body Care",
      rating: 4.8
    }
  ]

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setProducts(allProducts)
      setFilteredProducts(allProducts)
      setLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    let filtered = products

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => product.category === selectedCategory)
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredProducts(filtered)
  }, [selectedCategory, searchTerm, products])

  const categories = [...new Set(allProducts.map(product => product.category))]

  const handleAddToCart = (product) => {
    const savedCart = localStorage.getItem('cart')
    const cart = savedCart ? JSON.parse(savedCart) : []
    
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
    
    localStorage.setItem('cart', JSON.stringify(updatedCart))
    
    // Show success message
    const successMessage = document.createElement('div')
    successMessage.className = 'fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-up'
    successMessage.textContent = `${product.name} added to cart!`
    document.body.appendChild(successMessage)
    
    setTimeout(() => {
      document.body.removeChild(successMessage)
    }, 3000)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-pink-50">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Beauty & Cosmetics</h1>
          </div>
          
          {/* Loading skeleton */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">
                <div className="h-64 bg-gray-200"></div>
                <div className="p-6">
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded mb-4 w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-4"></div>
                  <div className="flex justify-between items-center">
                    <div className="h-6 bg-gray-200 rounded w-20"></div>
                    <div className="h-8 bg-gray-200 rounded w-24"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-pink-50">
      {/* Search Bar */}
      <div className="sticky top-16 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for beauty products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 pl-12 pr-4 text-gray-900 bg-white border border-gray-300 rounded-full focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 shadow-sm"
              />
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Beauty & Cosmetics</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our premium collection of beauty products
          </p>
        </div>

        {/* Category Filters */}
        <CategoryFilters
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ModernProducts
