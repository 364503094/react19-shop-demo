export default function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar__inner">
        <a className="topbar__link" href="/login">登录</a>
        <a className="topbar__link" href="/register">注册</a>
        <a className="topbar__link" href="/cart">购物车</a>
      </div>
    </div>
  )
}
