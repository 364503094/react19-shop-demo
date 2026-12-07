import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <div className="not-found">
      <h1>404 - 页面不存在</h1>
      <p>您访问的页面走丢了，内容后续完善中……</p>
      <Link to="/">返回首页</Link>
    </div>
  )
}