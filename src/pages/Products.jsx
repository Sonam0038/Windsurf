import { useState, useEffect } from 'react'
import './Products.css'

const FALLBACK_IMG = 'https://via.placeholder.com/300x300/f5f0eb/888?text=No+Image'
const PRODUCT_TYPES = ['lipstick', 'foundation', 'blush', 'bronzer', 'eyebrow', 'eyeliner', 'eyeshadow', 'mascara', 'lip_liner', 'nail_polish']
const TYPE_LABELS = { lipstick: 'Lipstick', foundation: 'Foundation', blush: 'Blush', bronzer: 'Bronzer', eyebrow: 'Brow', eyeliner: 'Eyeliner', eyeshadow: 'Eyeshadow', mascara: 'Mascara', lip_liner: 'Lip Liner', nail_polish: 'Nail Polish' }

const Products = () => {
  const [products, setProducts] = useState([])
  const [filtered, setFiltered] = useState([])
  const [activeType, setActiveType] = useState('')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('https://makeup-api.herokuapp.com/api/v1/products.json')
      .then(res => res.json())
      .then(data => {
        const valid = data.filter(p => p.name)
        setProducts(valid)
        setFiltered(valid.slice(0, 60))
        setLoading(false)
      })
      .catch(() => {
        setError('Failed to load products. Please try again.')
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    let list = products
    if (activeType) list = list.filter(p => p.product_type === activeType)
    if (search) list = list.filter(p =>
      (p.name || '').toLowerCase().includes(search.toLowerCase()) ||
      (p.brand || '').toLowerCase().includes(search.toLowerCase())
    )
    setFiltered(list.slice(0, 60))
  }, [activeType, search, products])

  const imgSrc = (p) => (p.image_link?.startsWith('http') ? p.image_link : FALLBACK_IMG)
  const fmtPrice = (price) => (parseFloat(price) ? `$${parseFloat(price).toFixed(2)}` : 'N/A')

  return (
    <div className="products-page">

      {/* Header */}
      <div className="products-header">
        <h1>Beauty Edit</h1>
        <p>Curated cosmetic collection</p>
        <input
          type="text"
          placeholder="Search products or brands…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Filter Tabs */}
      <div className="filter-row">
        <button className={`filter-btn ${activeType === '' ? 'active' : ''}`} onClick={() => setActiveType('')}>All</button>
        {PRODUCT_TYPES.map(t => (
          <button key={t} className={`filter-btn ${activeType === t ? 'active' : ''}`} onClick={() => setActiveType(t)}>
            {TYPE_LABELS[t]}
          </button>
        ))}
      </div>

      {/* State */}
      {loading && <div className="status">Loading products…</div>}
      {error && <div className="status error">{error}</div>}
      {!loading && filtered.length === 0 && <div className="status">No products found.</div>}

      {/* Grid */}
      <div className="products-grid">
        {filtered.map(product => (
          <div className="product-card" key={product.id} onClick={() => setSelected(product)}>
            <div className="card-img">
              <img src={imgSrc(product)} alt={product.name} onError={e => (e.target.src = FALLBACK_IMG)} />
            </div>
            <span className="card-brand">{product.brand || '—'}</span>
            <h3 className="card-name">{product.name}</h3>
            <p className="card-desc">
              {product.description
                ? product.description.replace(/<[^>]+>/g, '').slice(0, 80) + '…'
                : 'No description available.'}
            </p>
            <div className="card-footer">
              <span className="card-price">{fmtPrice(product.price)}</span>
              {product.rating && <span className="card-rating">★ {parseFloat(product.rating).toFixed(1)}</span>}
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)}>✕</button>
            <img src={imgSrc(selected)} alt={selected.name} onError={e => (e.target.src = FALLBACK_IMG)} className="modal-img" />
            <p className="modal-brand">{selected.brand}</p>
            <h2 className="modal-title">{selected.name}</h2>
            <p className="modal-price">{fmtPrice(selected.price)}</p>
            <p className="modal-desc">{selected.description?.replace(/<[^>]+>/g, '') || 'No description available.'}</p>
            {selected.product_link && (
              <a href={selected.product_link} target="_blank" rel="noreferrer" className="modal-link">View product ↗</a>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default Products