import { useEffect, useState } from 'react'
import './ProductModal.css'

function formatSom(value) {
  return value.toLocaleString('ru-RU')
}

function ProductModal({ product, onClose }) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [justAdded, setJustAdded] = useState(false)

  // Eslatma: App.jsx tomonidan key={product.id} berilgani uchun, mahsulot
  // almashganda bu komponent qaytadan mount bo'ladi va selectedIndex/justAdded
  // boshlang'ich holatiga avtomatik qaytadi (alohida useEffect shart emas).

  // Modal ochiq bo'lganda sahifa skrollini bloklash va Esc bosilganda yopish
  useEffect(() => {
    if (!product) return

    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [product, onClose])

  if (!product) return null

  const variant = product.variants[selectedIndex]

  const handleAddToCart = () => {
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 2000)
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <button type="button" className="modal__close" aria-label="Yopish" onClick={onClose}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 5l14 14M19 5L5 19" strokeLinecap="round" />
          </svg>
        </button>

        <div className="modal__image">
          <img src={variant.image} alt={product.title} />
        </div>

        <div className="modal__details">
          <h2 className="modal__title">{product.title}</h2>
          <hr className="modal__divider" />

          <p className="modal__label">Rang :</p>
          <div className="modal__variants">
            {product.variants.map((v, index) => (
              <button
                key={v.id}
                type="button"
                className={
                  'modal__variant' + (index === selectedIndex ? ' modal__variant--active' : '')
                }
                onClick={() => setSelectedIndex(index)}
                aria-label={v.label}
                title={v.label}
              >
                <img src={v.image} alt={v.label} />
              </button>
            ))}
          </div>

          <div className="modal__price-row">
            <span className="modal__price">{formatSom(product.price)}</span>
            {product.oldPrice && (
              <span className="modal__old-price">{formatSom(product.oldPrice)}</span>
            )}
          </div>

          <p className={'modal__stock' + (product.inStock ? '' : ' modal__stock--out')}>
            {product.inStock ? 'Sotuvda ta bor' : "Sotuvda yo'q"}
          </p>

          <button
            type="button"
            className="modal__add-btn"
            onClick={handleAddToCart}
            disabled={!product.inStock}
          >
            {justAdded ? "Qo'shildi ✓" : "Savatga qo'shish"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductModal
