import { useState, useEffect } from 'react'

const Hero = () => {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  return (
    <div className="relative bg-gradient-to-br from-blue-50 via-white to-pink-50 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-pink-200 to-purple-200 rounded-full opacity-20 blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 animate-fade-in">
            Beauty & Cosmetics
          </h1>
          
          <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto animate-slide-up">
            Discover premium beauty products that enhance your natural radiance and confidence
          </p>

          {user ? (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 max-w-md mx-auto shadow-xl animate-scale-up">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                Welcome back, {user.name}! ✨
              </h2>
              <p className="text-gray-600">
                Ready to explore our exclusive collection?
              </p>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
              <a
                href="/products"
                className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              >
                Shop Now
              </a>
              <a
                href="/register"
                className="bg-white hover:bg-gray-50 text-primary-600 border-2 border-primary-600 px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              >
                Join Us
              </a>
            </div>
          )}
        </div>

        {/* Floating elements */}
        {/* <div className="absolute top-10 left-10 animate-bounce">
          <span className="text-4xl">💄</span>
        </div>
        <div className="absolute top-20 right-20 animate-bounce" style={{ animationDelay: '0.5s' }}>
          <span className="text-3xl">💎</span>
        </div>
        <div className="absolute bottom-20 left-20 animate-bounce" style={{ animationDelay: '1s' }}>
          <span className="text-3xl">🌸</span>
        </div>
        <div className="absolute bottom-10 right-10 animate-bounce" style={{ animationDelay: '1.5s' }}>
          <span className="text-4xl">✨</span>
        </div> */}
      </div>
    </div>
  )
}

export default Hero
