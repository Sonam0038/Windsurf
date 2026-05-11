import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ModernNavbar from './components/ModernNavbar'
import Login from './pages/Login'
import Register from './pages/Register'
import ModernHome from './pages/ModernHome'
import ModernProducts from './pages/ModernProducts'
import Cart from './pages/Cart'
import './index.css'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-blue-50">
        <ModernNavbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<ModernHome />} />
            <Route path="/products" element={<ModernProducts />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
