// src/pages/ProductDetailPage.tsx
import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { getProductById } from '../data/mock'
import { cartStore } from '../store/cartStore'

export default function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>()
  const product = getProductById(productId)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  if (!product) {
    return (
      <div className="product-detail product-detail--missing">
        <p>商品不存在或已下架。</p>
        <Link to="/" className="btn btn--primary">
          返回首页
        </Link>
      </div>
    )
  }

  const handleAddToCart = () => {
    cartStore.add(product, qty)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="product-detail">
      <div className="product-detail__gallery" style={{ background: product.gradient }}>
        <span className="product-detail__emoji">{product.emoji}</span>
      </div>

      <div className="product-detail__info">
        <h1 className="product-detail__title">{product.title}</h1>
        <div className="product-detail__price">${product.price.toFixed(2)}</div>
        {product.originalPrice ? (
          <div className="product-detail__origin">原价 ${product.originalPrice.toFixed(2)}</div>
        ) : null}

        <p className="product-detail__meta">
          销量 {product.sold.toLocaleString()} · 评分 {product.rating} · {product.shippedFrom} 发货
        </p>

        <div className="product-detail__qty">
          <span>数量</span>
          <div className="qty-stepper">
            <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))}>
              −
            </button>
            <span>{qty}</span>
            <button type="button" onClick={() => setQty((q) => q + 1)}>
              ＋
            </button>
          </div>
        </div>

        <div className="product-detail__actions">
          <button type="button" className="btn btn--outline" onClick={handleAddToCart}>
            {added ? '已加入购物车 ✓' : '加入购物车'}
          </button>
          <Link to="/cart" className="btn btn--primary">
            去购物车
          </Link>
        </div>
      </div>
    </div>
  )
}
