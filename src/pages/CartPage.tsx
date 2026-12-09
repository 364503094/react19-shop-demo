// src/pages/CartPage.tsx
import { Link } from 'react-router'
import { cartStore, useCart } from '../store/cartStore'

export default function CartPage() {
  const items = useCart()
  const total = cartStore.total()

  if (items.length === 0) {
    return (
      <div className="cart-page cart-page--empty">
        <p>购物车还是空的～</p>
        <Link to="/" className="btn btn--primary">
          去逛逛
        </Link>
      </div>
    )
  }

  return (
    <div className="cart-page">
      {items.map((item) => (
        <div key={item.productId} className="cart-page__item">
          <div className="cart-page__item-thumb">{item.emoji}</div>
          <div className="cart-page__item-info">
            <Link to={`/product/${item.productId}`} className="cart-page__item-title">
              {item.title}
            </Link>
            <span className="cart-page__item-price">${item.price.toFixed(2)}</span>
          </div>
          <div className="qty-stepper">
            <button
              type="button"
              onClick={() => cartStore.setQty(item.productId, item.qty - 1)}
            >
              −
            </button>
            <span>{item.qty}</span>
            <button
              type="button"
              onClick={() => cartStore.setQty(item.productId, item.qty + 1)}
            >
              ＋
            </button>
          </div>
          <button
            type="button"
            className="cart-page__remove"
            onClick={() => cartStore.remove(item.productId)}
          >
            删除
          </button>
        </div>
      ))}

      <div className="cart-page__checkout-bar">
        <span className="cart-page__total">
          合计：<span className="cart-page__total-price">${total.toFixed(2)}</span>
        </span>
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => window.alert('学习项目：结算流程暂未实现，后续可接入订单页 / K8s 后端。')}
        >
          去结算
        </button>
      </div>
    </div>
  )
}
