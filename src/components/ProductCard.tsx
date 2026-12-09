// src/components/ProductCard.tsx
import { Link } from 'react-router'
import type { Product } from '../data/mock'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-card__media" style={{ background: product.gradient }}>
        <span className="product-card__emoji">{product.emoji}</span>
        {product.discount ? (
          <span className="product-card__discount">-{product.discount}%</span>
        ) : null}
        {product.flash && <span className="product-card__flash-tag">12.12</span>}
      </div>
      <div className="product-card__body">
        <h3 className="product-card__title">{product.title}</h3>
        <div className="product-card__price-row">
          <span className="product-card__price">${product.price.toFixed(2)}</span>
          {product.originalPrice ? (
            <span className="product-card__origin">${product.originalPrice.toFixed(2)}</span>
          ) : null}
        </div>
        <div className="product-card__meta">
          {product.shopType === 'mall' && <span className="product-card__badge product-card__badge--mall">Mall</span>}
          {product.shopType === 'preferred' && (
            <span className="product-card__badge product-card__badge--preferred">Preferred</span>
          )}
          <span className="product-card__sold">Sold {product.sold.toLocaleString()}</span>
        </div>
      </div>
    </Link>
  )
}
