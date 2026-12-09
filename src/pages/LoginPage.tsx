// src/pages/LoginPage.tsx
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'

export default function LoginPage() {
  const navigate = useNavigate()
  const [account, setAccount] = useState('')
  const [password, setPassword] = useState('')

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // 学习项目：不做真实鉴权，提交后直接回首页
    navigate('/')
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={onSubmit}>
        <h1 className="login-card__title">登录 ShopDemo</h1>
        <label className="login-card__field">
          <span>账号</span>
          <input
            value={account}
            onChange={(e) => setAccount(e.target.value)}
            placeholder="请输入手机号 / 邮箱"
            required
          />
        </label>
        <label className="login-card__field">
          <span>密码</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="请输入密码"
            required
          />
        </label>
        <button type="submit" className="btn btn--primary login-card__submit">
          登录
        </button>
        <p className="login-card__tip">
          学习项目，任意账号密码即可登录。<Link to="/">返回首页</Link>
        </p>
      </form>
    </div>
  )
}
