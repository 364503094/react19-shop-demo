export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-header__logo" href="/">ShopDemo</a>
        <div className="site-header__search">
          <input className="site-header__search-input" placeholder="搜索商品" />
          <button className="site-header__search-btn">搜索</button>
        </div>
        <a className="site-header__cart" href="/cart">
          购物车
          <span className="site-header__cart-badge">0</span>
        </a>
      </div>
    </header>
  )
}
