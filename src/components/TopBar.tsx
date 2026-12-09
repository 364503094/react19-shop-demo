// src/components/TopBar.tsx
import { Link } from 'react-router'

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar__inner">
        <Link className="topbar__link" to="/login">
          登录
        </Link>
        <Link className="topbar__link" to="/login">
          注册
        </Link>
        <Link className="topbar__link" to="/cart">
          购物车
        </Link>
      </div>
    </div>
  )
}
