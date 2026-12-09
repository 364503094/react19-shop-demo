// src/components/CartButton.tsx
import { Link } from 'react-router'
import { useCart } from '../store/cartStore'

export default function CartButton() {
  const items = useCart()
  const count = items.reduce((sum, i) => sum + i.qty, 0)

  return (
    <Link to="/cart" className="cart-button" aria-label="购物车">
      <span className="cart-button__icon">🛒</span>
      <span className="cart-button__text">购物车</span>
      {count > 0 && <span className="cart-button__badge">{count}</span>}
    </Link>
  )
}
