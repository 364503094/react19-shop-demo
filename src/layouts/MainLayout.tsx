import { Outlet } from 'react-router'
import TopBar from '../components/TopBar'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'

export default function MainLayout() {
  return (
    <div className="layout">
      <TopBar />
      <SiteHeader />
      <main className="container layout__main">
        <Outlet />   {/* 匹配到的子页面会渲染在这里 */}
      </main>
      <SiteFooter />
   </div>
  )
}
