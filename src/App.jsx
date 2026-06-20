import { useState } from 'react'
import ProductCard from './components/ProductCard.jsx'
import ProductModal from './components/ProductModal.jsx'
import { products } from './data/products.js'
import './App.css'

function App() {
  const [activeProduct, setActiveProduct] = useState(null)

  return (
    <div className="page">
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onOpen={() => setActiveProduct(product)}
          />
        ))}
      </div>

      <ProductModal
        key={activeProduct?.id ?? 'none'}
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />
    </div>
  )
}

export default App
