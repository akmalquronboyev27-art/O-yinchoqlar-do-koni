import './ProductCard.css'

function formatSom(value) {
  return value.toLocaleString('ru-RU')
}

function ProductCard({ product, onOpen }) {
  const cover = product.variants[product.variants.length - 1].image

  return (
    <article className="product-card" onClick={onOpen}>
      <div className="product-card__image">
        <img src={cover} alt={product.title} />
      </div>

      <h3 className="product-card__title">{product.title}</h3>

      <div className="product-card__price-row">
        <div className="product-card__prices">
          {product.oldPrice && (
            <span className="product-card__old-price">{formatSom(product.oldPrice)}</span>
          )}
          <span className="product-card__price">{formatSom(product.price)}</span>
        </div>

        <button
          type="button"
          className="product-card__cart-btn"
          aria-label="Savatga qo'shish"
          onClick={(event) => {
            event.stopPropagation()
            onOpen()
          }}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path d="M6 7h14l-1.5 9.5a2 2 0 0 1-2 1.7H9a2 2 0 0 1-2-1.7L6 7Z" strokeLinejoin="round" />
            <path d="M9 7V5.5A2.5 2.5 0 0 1 11.5 3h1A2.5 2.5 0 0 1 15 5.5V7" />
            <circle cx="9.5" cy="20" r="1" fill="currentColor" stroke="none" />
            <circle cx="15.5" cy="20" r="1" fill="currentColor" stroke="none" />
          </svg>
        </button>
      </div>
    </article>
  )
}

export default ProductCard
