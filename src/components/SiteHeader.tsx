// src/components/SiteHeader.tsx
import { Link } from 'react-router'
import SearchBar from './SearchBar'
import HotKeywords from './HotKeywords'
import CartButton from './CartButton'

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="site-header__logo">
          ShopDemo
        </Link>
        <SearchBar />
        <CartButton />
      </div>
      <HotKeywords />
    </header>
  )
}
